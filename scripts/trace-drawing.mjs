#!/usr/bin/env node
// Traces a photographed ink drawing into the polyline format of src/data/cadavre.json:
//   { w, h, paths: [[penWidth, x0, y0, x1, y1, …], …] }
//
//   node scripts/trace-drawing.mjs            # every drawing below
//   node scripts/trace-drawing.mjs kitty      # one drawing
//   node scripts/trace-drawing.mjs kitty --preview /tmp/kitty.png   # also writes /tmp/kitty-mask.png
//
// Steps: crop → flatten the light → threshold → drop specks and anything touching the
// crop edge → thin to a centre line → follow the lines → split where the pen width
// changes → simplify → scale to drawing units.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const HEIGHT = 1231; // drawing units, the same as cadavre.json
const MARGIN = 6;
const EDGE = 12; // px: a blob this close to the crop's sides or bottom is not part of the drawing

const JOBS = {
	kitty: {
		src: 'assets-incoming/cadavre/kitty.jpg',
		out: 'src/data/cadavre-2.json',
		crop: [208, 730, 1520, 3130], // left, top, width, height (photo pixels)
		// The paper's top edge (photo pixels): everything above it is the table.
		above: [[150, 742], [400, 762], [650, 776], [775, 780], [1025, 790], [1275, 796], [1525, 805], [1900, 806]],
		threshold: 0.74,
	},
	portrait: {
		// Orlando's self-portrait for the About section (PortraitSketch). The irises are erased:
		// the site draws them as circles that follow the pointer.
		src: 'assets-incoming/me/orlando-drawing.jpg',
		out: 'src/data/portrait.json',
		crop: [340, 1080, 1540, 1840],
		// x, y, radius (photo pixels): the two irises, then specks on the edge of a shadow.
		erase: [[955, 1785, 32], [1282, 1792, 33], [1560, 2185, 70]],
		marks: { leftIris: [955, 1785, 24], rightIris: [1282, 1792, 25] }, // iris centre and drawn radius
		threshold: 0.84, // a fine, light pen: a looser threshold keeps the lines whole
	},
	house: {
		src: 'assets-incoming/cadavre/house.jpg',
		out: 'src/data/cadavre-3.json',
		crop: [150, 0, 1710, 2940],
		above: [[150, 4], [600, 9], [876, 18], [1275, 38], [1900, 62]],
		threshold: 0.74,
	},
};

// ---------- image → ink mask ----------

async function inkMask(job) {
	const [cx, cy, w, h] = job.crop;
	const { data: gray } = await sharp(job.src)
		.rotate()
		.extract({ left: cx, top: cy, width: w, height: h })
		.greyscale()
		.blur(0.8)
		.raw()
		.toBuffer({ resolveWithObject: true });

	// Table above the paper edge: painted over with the paper just below the edge.
	if (job.above) {
		const edge = new Int32Array(w);
		for (let x = 0; x < w; x++) {
			const px = x + cx;
			const pts = job.above;
			let k = 0;
			while (k < pts.length - 2 && pts[k + 1][0] < px) k++;
			const [x0, y0] = pts[k];
			const [x1, y1] = pts[k + 1];
			edge[x] = Math.round(y0 + ((y1 - y0) * (px - x0)) / (x1 - x0)) + 4 - cy;
		}
		for (let x = 0; x < w; x++) {
			if (edge[x] <= 0) continue;
			let paper = 0;
			for (let d = -25; d <= 25; d++) {
				const xx = Math.min(w - 1, Math.max(0, x + d));
				const yy = Math.min(h - 1, Math.max(0, edge[xx] + 8));
				paper = Math.max(paper, gray[yy * w + xx]);
			}
			for (let y = 0; y < Math.min(h, edge[x]); y++) gray[y * w + x] = paper;
		}
	}

	// Paper brightness: brightest value per 16 px block, widened, smoothed. This follows
	// shadows and uneven light, so one threshold works across the whole sheet.
	const B = 16;
	const bw = Math.ceil(w / B);
	const bh = Math.ceil(h / B);
	let bg = new Float32Array(bw * bh);
	for (let by = 0; by < bh; by++) {
		for (let bx = 0; bx < bw; bx++) {
			let m = 0;
			for (let y = by * B; y < Math.min(h, by * B + B); y++) {
				for (let x = bx * B; x < Math.min(w, bx * B + B); x++) m = Math.max(m, gray[y * w + x]);
			}
			bg[by * bw + bx] = m;
		}
	}
	const pass = (src, r, fn) => {
		const out = new Float32Array(src.length);
		for (let y = 0; y < bh; y++) {
			for (let x = 0; x < bw; x++) {
				let acc = fn === 'max' ? 0 : 0;
				let n = 0;
				for (let dy = -r; dy <= r; dy++) {
					for (let dx = -r; dx <= r; dx++) {
						const yy = Math.min(bh - 1, Math.max(0, y + dy));
						const xx = Math.min(bw - 1, Math.max(0, x + dx));
						const v = src[yy * bw + xx];
						if (fn === 'max') acc = Math.max(acc, v);
						else acc += v;
						n++;
					}
				}
				out[y * bw + x] = fn === 'max' ? acc : acc / n;
			}
		}
		return out;
	};
	bg = pass(pass(bg, 3, 'max'), 3, 'mean');

	const ink = new Uint8Array(w * h);
	for (let y = 1; y < h - 1; y++) {
		const fy = Math.min(bh - 1.001, Math.max(0, (y + 0.5) / B - 0.5));
		const y0 = Math.floor(fy);
		const ty = fy - y0;
		for (let x = 1; x < w - 1; x++) {
			const fx = Math.min(bw - 1.001, Math.max(0, (x + 0.5) / B - 0.5));
			const x0 = Math.floor(fx);
			const tx = fx - x0;
			const a = bg[y0 * bw + x0] * (1 - tx) + bg[y0 * bw + x0 + 1] * tx;
			const b = bg[(y0 + 1) * bw + x0] * (1 - tx) + bg[(y0 + 1) * bw + x0 + 1] * tx;
			const paper = a * (1 - ty) + b * ty;
			if (gray[y * w + x] < paper * job.threshold) ink[y * w + x] = 1;
		}
	}

	// Connected blobs: drop specks and anything that touches the crop edge (holes, table).
	const before = Uint8Array.from(ink);
	const label = new Int32Array(w * h);
	const stack = [];
	let next = 0;
	for (let start = 0; start < w * h; start++) {
		if (!ink[start] || label[start]) continue;
		next++;
		const members = [];
		let touches = false;
		let nearSide = false;
		stack.push(start);
		label[start] = next;
		while (stack.length) {
			const i = stack.pop();
			members.push(i);
			const x = i % w;
			const y = (i - x) / w;
			if (x < EDGE || y < 2 || x >= w - EDGE || y >= h - EDGE) touches = true;
			if (x < EDGE * 4 || x >= w - EDGE * 4) nearSide = true;
			for (let dy = -1; dy <= 1; dy++) {
				for (let dx = -1; dx <= 1; dx++) {
					const j = i + dy * w + dx;
					if (ink[j] && !label[j]) {
						label[j] = next;
						stack.push(j);
					}
				}
			}
		}
		// (a small blob right by the side of the crop is a crumb of torn paper)
		if (touches || members.length < 7 || (nearSide && members.length < 80)) for (const i of members) ink[i] = 0;
	}
	// Circles to leave out of the trace (photo pixels).
	for (const [ex, ey, r] of job.erase ?? []) {
		const [x0, y0] = [ex - cx, ey - cy];
		for (let y = Math.max(0, y0 - r); y <= Math.min(h - 1, y0 + r); y++) {
			for (let x = Math.max(0, x0 - r); x <= Math.min(w - 1, x0 + r); x++) {
				if ((x - x0) ** 2 + (y - y0) ** 2 <= r * r) ink[y * w + x] = 0;
			}
		}
	}
	return { ink, before, w, h };
}

// ---------- ink mask → centre lines ----------

// Distance (chamfer 3-4, in pixels) from each set pixel of `mask` to the nearest unset one.
// On the ink mask this is half the pen width at the centre line.
function distance(mask, w, h) {
	const d = new Float32Array(w * h);
	const BIG = 1e6;
	for (let i = 0; i < w * h; i++) d[i] = mask[i] ? BIG : 0;
	for (let y = 1; y < h - 1; y++) {
		for (let x = 1; x < w - 1; x++) {
			const i = y * w + x;
			if (!d[i]) continue;
			d[i] = Math.min(d[i], d[i - 1] + 3, d[i - w] + 3, d[i - w - 1] + 4, d[i - w + 1] + 4);
		}
	}
	for (let y = h - 2; y > 0; y--) {
		for (let x = w - 2; x > 0; x--) {
			const i = y * w + x;
			if (!d[i]) continue;
			d[i] = Math.min(d[i], d[i + 1] + 3, d[i + w] + 3, d[i + w + 1] + 4, d[i + w - 1] + 4);
		}
	}
	for (let i = 0; i < w * h; i++) d[i] /= 3;
	return d;
}

// Zhang–Suen thinning, in place.
function thin(img, w) {
	let list = [];
	for (let i = 0; i < img.length; i++) if (img[i]) list.push(i);
	let changed = true;
	while (changed) {
		changed = false;
		for (let pass = 0; pass < 2; pass++) {
			const del = [];
			for (const i of list) {
				if (!img[i]) continue;
				const p2 = img[i - w], p3 = img[i - w + 1], p4 = img[i + 1], p5 = img[i + w + 1];
				const p6 = img[i + w], p7 = img[i + w - 1], p8 = img[i - 1], p9 = img[i - w - 1];
				const n = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
				if (n < 2 || n > 6) continue;
				const turns =
					(!p2 && p3) + (!p3 && p4) + (!p4 && p5) + (!p5 && p6) + (!p6 && p7) + (!p7 && p8) + (!p8 && p9) + (!p9 && p2);
				if (turns !== 1) continue;
				if (pass === 0 ? p2 * p4 * p6 || p4 * p6 * p8 : p2 * p4 * p8 || p2 * p6 * p8) continue;
				del.push(i);
			}
			for (const i of del) img[i] = 0;
			if (del.length) changed = true;
		}
		list = list.filter((i) => img[i]);
	}
}

// Follows the skeleton into chains of pixel indices. A diagonal step only counts when
// the two pixels do not already share a straight neighbour, so corners are not doubled.
function chains(sk, w) {
	const STEPS = [-w, 1, w, -1, -w + 1, w + 1, w - 1, -w - 1];
	const neighbours = (i) => {
		const out = [];
		for (let k = 0; k < 4; k++) if (sk[i + STEPS[k]]) out.push(i + STEPS[k]);
		if (sk[i - w + 1] && !sk[i - w] && !sk[i + 1]) out.push(i - w + 1);
		if (sk[i + w + 1] && !sk[i + w] && !sk[i + 1]) out.push(i + w + 1);
		if (sk[i + w - 1] && !sk[i + w] && !sk[i - 1]) out.push(i + w - 1);
		if (sk[i - w - 1] && !sk[i - w] && !sk[i - 1]) out.push(i - w - 1);
		return out;
	};
	const degree = new Uint8Array(sk.length);
	const pixels = [];
	for (let i = 0; i < sk.length; i++) {
		if (!sk[i]) continue;
		pixels.push(i);
		degree[i] = neighbours(i).length;
	}
	const seen = new Uint8Array(sk.length);
	const direct = new Set(); // node-to-node steps already walked
	const out = [];
	for (const start of pixels) {
		if (degree[start] === 2) continue;
		if (degree[start] === 0) {
			out.push({ px: [start], ends: [0, 0] });
			continue;
		}
		for (const first of neighbours(start)) {
			if (degree[first] === 2 ? seen[first] : direct.has(Math.min(start, first) * sk.length + Math.max(start, first))) continue;
			const px = [start, first];
			let prev = start;
			let cur = first;
			while (degree[cur] === 2) {
				seen[cur] = 1;
				const [a, b] = neighbours(cur);
				const to = a === prev ? b : a;
				prev = cur;
				cur = to;
				px.push(cur);
			}
			if (px.length === 2) direct.add(Math.min(start, first) * sk.length + Math.max(start, first));
			out.push({ px, ends: [degree[start], degree[cur]] });
		}
	}
	// closed loops with no junction
	for (const start of pixels) {
		if (degree[start] !== 2 || seen[start]) continue;
		const px = [start];
		seen[start] = 1;
		let prev = start;
		let cur = neighbours(start)[0];
		while (cur !== start && !seen[cur]) {
			seen[cur] = 1;
			px.push(cur);
			const [a, b] = neighbours(cur);
			const to = a === prev ? b : a;
			prev = cur;
			cur = to;
		}
		px.push(start);
		out.push({ px, ends: [2, 2] });
	}
	return out;
}

// Ramer–Douglas–Peucker on [x, y] points.
function simplify(pts, tol) {
	if (pts.length < 3) return pts;
	const keep = new Uint8Array(pts.length);
	keep[0] = keep[pts.length - 1] = 1;
	const todo = [[0, pts.length - 1]];
	while (todo.length) {
		const [a, b] = todo.pop();
		const [ax, ay] = pts[a];
		const [bx, by] = pts[b];
		const len = Math.hypot(bx - ax, by - ay) || 1;
		let worst = 0;
		let at = -1;
		for (let i = a + 1; i < b; i++) {
			const d =
				len === 1 && ax === bx && ay === by
					? Math.hypot(pts[i][0] - ax, pts[i][1] - ay)
					: Math.abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / len;
			if (d > worst) {
				worst = d;
				at = i;
			}
		}
		if (worst > tol) {
			keep[at] = 1;
			todo.push([a, at], [at, b]);
		}
	}
	return pts.filter((_, i) => keep[i]);
}

async function trace(name, preview) {
	const job = JOBS[name];
	const { ink, before, w, h } = await inkMask(job);
	if (preview) {
		// what the threshold saw: kept ink in black, dropped blobs in red
		const rgb = Buffer.alloc(w * h * 3, 255);
		for (let i = 0; i < w * h; i++) {
			if (!before[i]) continue;
			rgb[i * 3] = ink[i] ? 0 : 220;
			rgb[i * 3 + 1] = rgb[i * 3 + 2] = 0;
		}
		await sharp(rgb, { raw: { width: w, height: h, channels: 3 } }).png().toFile(preview.replace(/(\.\w+)$/, '-mask$1'));
	}
	const dist = distance(ink, w, h);

	// The usual pen: median half-width along the ridges of the ink.
	const ridge = [];
	for (let y = 1; y < h - 1; y++) {
		for (let x = 1; x < w - 1; x++) {
			const i = y * w + x;
			const v = dist[i];
			if (v < 1.5) continue;
			if (v >= dist[i - 1] && v >= dist[i + 1] && v >= dist[i - w] && v >= dist[i + w]) ridge.push(v);
		}
	}
	ridge.sort((p, q) => p - q);
	const pen = ridge[ridge.length >> 1] || 3;

	// Solid areas (a filled triangle, a fat drop) are much wider than the pen. A centre
	// line cannot draw them, so they are cut out here and filled with hatching below.
	const R = Math.max(7, pen * 2.4);
	const far = new Uint8Array(w * h); // 1 = not a core pixel
	for (let i = 0; i < w * h; i++) far[i] = dist[i] >= R ? 0 : 1;
	const toCore = distance(far, w, h);
	const solid = new Uint8Array(w * h);
	for (let i = 0; i < w * h; i++) if (ink[i] && toCore[i] <= R - 0.5) solid[i] = 1;
	const fills = [];
	{
		const seen = new Uint8Array(w * h);
		const stack = [];
		for (let start = 0; start < w * h; start++) {
			if (!solid[start] || seen[start]) continue;
			const members = [];
			stack.push(start);
			seen[start] = 1;
			while (stack.length) {
				const i = stack.pop();
				members.push(i);
				for (const j of [i - 1, i + 1, i - w, i + w]) {
					if (solid[j] && !seen[j]) {
						seen[j] = 1;
						stack.push(j);
					}
				}
			}
			if (members.length < Math.PI * R * R * 1.5) for (const i of members) solid[i] = 0; // just a blot on a line
			else fills.push(members);
		}
	}

	const sk = new Uint8Array(w * h);
	for (let i = 0; i < w * h; i++) sk[i] = ink[i] && !solid[i] ? 1 : 0;
	const lineDist = distance(sk, w, h);
	thin(sk, w);

	// Short spurs are thinning noise on a rough edge: erase them, then follow the lines again.
	const widthAt = (i) => Math.max(1, lineDist[i] * 2 - 1);
	for (const c of chains(sk, w)) {
		const [a, b] = c.ends;
		if (!((a === 1 && b >= 3) || (b === 1 && a >= 3))) continue;
		const junction = a >= 3 ? c.px[0] : c.px[c.px.length - 1];
		if (c.px.length - 1 >= Math.min(14, widthAt(junction) * 0.8)) continue;
		for (const i of c.px) if (i !== junction) sk[i] = 0;
	}

	// bounding box of the ink, to place the drawing in its own units
	let minX = w, minY = h, maxX = 0, maxY = 0;
	for (let i = 0; i < ink.length; i++) {
		if (!ink[i]) continue;
		const x = i % w;
		const y = (i - x) / w;
		minX = Math.min(minX, x); maxX = Math.max(maxX, x);
		minY = Math.min(minY, y); maxY = Math.max(maxY, y);
	}
	const k = (HEIGHT - MARGIN * 2) / (maxY - minY);
	const W = Math.round((maxX - minX) * k + MARGIN * 2);
	const ux = (x) => Math.round((x - minX) * k + MARGIN);
	const uy = (y) => Math.round((y - minY) * k + MARGIN);
	const uw = (px) => Math.max(1, Math.round(px * k * 10) / 10);

	const paths = [];
	for (const c of chains(sk, w)) {
		const n = c.px.length;
		const widths = c.px.map(widthAt);
		// median of 5 along the chain: one fat pixel does not make a new piece
		const smooth = widths.map((_, i) => {
			const win = widths.slice(Math.max(0, i - 2), Math.min(n, i + 3)).sort((p, q) => p - q);
			return win[win.length >> 1];
		});
		let from = 0;
		while (from < n) {
			let sum = smooth[from];
			let to = from;
			while (to + 1 < n) {
				const mean = sum / (to - from + 1);
				if (to - from >= 4 && Math.abs(smooth[to + 1] - mean) > Math.max(2.6, mean * 0.4)) break;
				to++;
				sum += smooth[to];
			}
			const pts = [];
			for (let i = from; i <= to; i++) {
				const x = c.px[i] % w;
				pts.push([x, (c.px[i] - x) / w]);
			}
			const flat = [uw(sum / (to - from + 1))];
			let lx = NaN;
			let ly = NaN;
			for (const [x, y] of simplify(pts, 0.85 / k)) {
				if (ux(x) === lx && uy(y) === ly) continue;
				lx = ux(x);
				ly = uy(y);
				flat.push(lx, ly);
			}
			paths.push(flat);
			if (to === n - 1) break;
			from = to; // pieces share their joint
		}
	}

	// Hatching for the solid areas: one horizontal stroke per run of ink, row after row.
	// The renderer draws a stroke at 0.82 × its width, so the rows overlap a little.
	const step = Math.max(4, pen * 1.6);
	const drawn = step * 1.3;
	for (const members of fills) {
		const rows = new Map();
		for (const i of members) {
			const x = i % w;
			const y = (i - x) / w;
			const row = rows.get(y) ?? rows.set(y, []).get(y);
			row.push(x);
		}
		const ys = [...rows.keys()].sort((p, q) => p - q);
		const top = ys[0];
		const count = Math.max(1, Math.round((ys[ys.length - 1] - top + 1) / step));
		const pitch = (ys[ys.length - 1] - top + 1) / count;
		for (let r = 0; r < count; r++) {
			const y = Math.round(top + (r + 0.5) * pitch);
			const xs = (rows.get(y) ?? []).sort((p, q) => p - q);
			for (let a = 0; a < xs.length; ) {
				let b = a;
				while (b + 1 < xs.length && xs[b + 1] === xs[b] + 1) b++;
				const run = xs[b] - xs[a] + 1;
				const wide = Math.min(pitch * 1.3, drawn * 1.2, run);
				const inset = Math.min(run / 2, wide / 2);
				const x0 = ux(xs[a] + inset);
				const x1 = ux(xs[b] + 1 - inset);
				const flat = [uw(wide / 0.82), x0, uy(y)];
				if (x1 > x0) flat.push(x1, uy(y));
				paths.push(flat);
				a = b + 1;
			}
		}
	}
	// top to bottom, like cadavre.json
	paths.sort((p, q) => p[2] - q[2] || p[1] - q[1]);

	const art = { w: W, h: HEIGHT, paths };
	// Points the site animates itself (e.g. the portrait's irises), in drawing units: [x, y, radius].
	if (job.marks) {
		const [cx, cy] = job.crop;
		art.marks = Object.fromEntries(
			Object.entries(job.marks).map(([key, [x, y, r]]) => [key, [ux(x - cx), uy(y - cy), Math.round(r * k * 10) / 10]]),
		);
	}
	const json = JSON.stringify(art);
	await writeFile(job.out, json + '\n');
	const points = paths.reduce((s, p) => s + (p.length - 1) / 2, 0);
	console.log(`${name}: ${W}×${HEIGHT}, ${paths.length} paths, ${points} points, ${(json.length / 1024).toFixed(0)} kB → ${job.out}`);

	if (preview) {
		const d = (p) => {
			let s = `M${p[1]} ${p[2]}`;
			for (let i = 3; i < p.length; i += 2) s += `L${p[i]} ${p[i + 1]}`;
			return p.length === 3 ? s + 'h0' : s;
		};
		const svg =
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HEIGHT}" width="${W}" height="${HEIGHT}">` +
			`<rect width="100%" height="100%" fill="#f3f0e8"/><g fill="none" stroke="#161513" stroke-linecap="round" stroke-linejoin="round">` +
			paths.map((p) => `<path stroke-width="${(p[0] * 0.82).toFixed(2)}" d="${d(p)}"/>`).join('') +
			`</g></svg>`;
		await sharp(Buffer.from(svg)).png().toFile(preview);
	}
}

const args = process.argv.slice(2);
const at = args.indexOf('--preview');
const preview = at >= 0 ? args.splice(at, 2)[1] : null;
const names = args.length ? args : Object.keys(JOBS);
for (const name of names) {
	if (!JOBS[name]) throw new Error(`Unknown drawing "${name}". Known: ${Object.keys(JOBS).join(', ')}`);
	await trace(name, preview && names.length > 1 ? preview.replace(/(\.\w+)$/, `-${name}$1`) : preview);
}
