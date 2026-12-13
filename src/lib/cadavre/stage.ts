// The living drawing of the hero, on canvas.
//
//   build    the first drawing traces itself, top to bottom (once per session)
//   alive    the line trembles, hair waves, drops fall; the pointer melts what it touches
//   collapse enough is melted: all of it runs down
//   pool     the ink rests on the ground
//   rise     the ink climbs out of the puddle in streams and settles into the next drawing
//
// Three canvases, stacked: the puddle (a strip at the ground), the lines that only
// tremble (repainted every 150 ms), and on top whatever really moves at 60 fps.
import { DRAWINGS, FLOOR, firstArt, type Art, type Drawing } from './drawings';
import { Body, DRY, LANDED, RISING, WET, hash, type Line } from './melt';
import { Pool } from './pool';

const INK = '#161513';
const BUILD_MS = 1900;
const MELT_ALL_AT = 0.4; // share of the ink melted before the whole drawing gives way
const HEAL_AFTER_MS = 8000; // untouched this long, a partly melted drawing redraws itself (0 = never)
const ERASER_PX = 18; // radius of the eraser (a finger gets a bigger one)
const BREAK_AT = 9; // a neck of ink pulled this many times its length snaps into a drop
const POOL_REST_MS = 400;

type State = 'build' | 'alive' | 'collapse' | 'pool' | 'rise';
type Group = { lw: number; lines: Line[] };

export function mountCadavre(stage: HTMLElement, canvas: HTMLCanvasElement) {
	const ctx = canvas.getContext('2d');
	const under = () => {
		const c = document.createElement('canvas');
		c.setAttribute('aria-hidden', 'true');
		c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
		stage.insertBefore(c, canvas);
		return c;
	};
	const puddle = under();
	const layer = under();
	const pctx = puddle.getContext('2d');
	const lctx = layer.getContext('2d');
	if (!ctx || !pctx || !lctx) return; // the static SVG stays

	// the puddle only needs a strip around the ground line
	puddle.style.top = `${(2 * FLOOR - 1) * 100}%`;
	puddle.style.height = `${(1 - FLOOR) * 200}%`;

	// The stroke-by-stroke build plays once per session, and only if we got here
	// early: if the static drawing has been on screen for a while, erasing it to
	// redraw it would look like a glitch. Otherwise the canvas starts finished.
	const SEEN_KEY = 'arsomnia:cadavre-drawn';
	let seen = false;
	try {
		seen = sessionStorage.getItem(SEEN_KEY) === '1';
		sessionStorage.setItem(SEEN_KEY, '1');
	} catch {
		/* storage blocked: treat as first visit */
	}
	const playBuild = !seen && performance.now() < 1000;

	// ---------- which drawing ----------
	const arts: (Art | undefined)[] = [firstArt];
	const loading: boolean[] = [];
	let index = 0;
	let def: Drawing = DRAWINGS[0];
	let body = new Body(firstArt, def);
	// The pen of the first drawing is the pen of all of them.
	const firstPen = body.typical;
	const pool = new Pool();
	let state: State = 'build';

	function fetchArt(i: number) {
		if (arts[i] || loading[i]) return;
		loading[i] = true;
		DRAWINGS[i].load().then(
			(art) => (arts[i] = art),
			() => (loading[i] = false),
		);
	}

	// ---------- size ----------
	let width = 0;
	let height = 0;
	let strip = 0; // height of the puddle canvas
	let scale = 1;
	let offX = 0;
	let offY = 0;
	let groups: Group[] = [];
	let dripLines: Line[] = [];

	// Every drawing stands on the same ground line, so the puddle is at its feet.
	function fit() {
		const ground = height * FLOOR;
		scale = Math.min(width / body.w, ground / body.h);
		offX = (width - body.w * scale) / 2;
		offY = ground - body.h * scale;
		// Line weight: a usual line is as thick on screen as a usual line of the first
		// drawing at this size (times the drawing's own `pen`), whatever its scale. Finer lines
		// keep their proportion; fatter strokes and filled areas only gain what the pen
		// gained, so they do not swell out of shape.
		const usual = body.typical;
		const gain = (def.pen * firstPen * Math.min(width / firstArt.w, ground / firstArt.h)) / (usual * scale);
		const map = new Map<number, Group>();
		dripLines = [];
		for (const line of body.lines) {
			const w = line.w <= usual ? line.w * gain : line.w + (gain - 1) * usual;
			line.lw = Math.max(1, Math.round(w * scale * 0.82 * 2.5) / 2.5);
			let g = map.get(line.lw);
			if (!g) map.set(line.lw, (g = { lw: line.lw, lines: [] }));
			g.lines.push(line);
			if (line.drip) dripLines.push(line);
		}
		groups = Array.from(map.values());
		layerFrame = -1;
		split = false;
		puddleFrame = -1;
	}

	function resize() {
		const rect = stage.getBoundingClientRect();
		width = rect.width;
		height = rect.height;
		if (width < 2 || height < 2) return false;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		strip = height * (1 - FLOOR) * 2;
		canvas.width = layer.width = puddle.width = Math.floor(width * dpr);
		canvas.height = layer.height = Math.floor(height * dpr);
		puddle.height = Math.max(1, Math.floor(strip * dpr));
		for (const c of [ctx!, lctx!, pctx!]) c.setTransform(dpr, 0, 0, dpr, 0, 0);
		fit();
		return true;
	}

	// ---------- drawing ----------
	let t0 = 0;
	let layerFrame = -1;
	let layerDirty = false;
	let puddleFrame = -1;
	let split = false; // does the top canvas hold only what moves?
	let topDirty = false; // ink was running on the top canvas last frame
	let isLive = false;

	// Segments of melting lines, sorted by thickness (half pixels) and stroked together.
	const SLOTS = 48;
	const slots: (Float32Array | undefined)[] = [];
	const used = new Int32Array(SLOTS);
	function seg(thick: number, x0: number, y0: number, x1: number, y1: number) {
		const s = Math.max(1, Math.min(SLOTS - 1, Math.round(thick * 2)));
		let buf = slots[s];
		const n = used[s];
		if (!buf || n + 4 > buf.length) {
			const bigger = new Float32Array(Math.max(256, (buf?.length ?? 0) * 2));
			if (buf) bigger.set(buf);
			slots[s] = buf = bigger;
		}
		buf[n] = x0;
		buf[n + 1] = y0;
		buf[n + 2] = x1;
		buf[n + 3] = y1;
		used[s] = n + 4;
	}
	function flush(pen: CanvasRenderingContext2D) {
		pen.lineCap = 'round';
		pen.strokeStyle = INK;
		for (let s = 1; s < SLOTS; s++) {
			const n = used[s];
			if (!n) continue;
			const buf = slots[s]!;
			pen.lineWidth = s / 2;
			pen.beginPath();
			for (let k = 0; k < n; k += 4) {
				pen.moveTo(buf[k], buf[k + 1]);
				pen.lineTo(buf[k + 2], buf[k + 3]);
			}
			pen.stroke();
			used[s] = 0;
		}
	}

	function draw(now: number) {
		if (width < 2) return;
		const { X, Y, CUM, DY, DX, VY, STATE, SWX, SWY, SWK } = body;
		const elapsed = now - t0;
		const build = Math.min(1, elapsed / BUILD_MS);
		const time = elapsed / 1000;
		const boilFrame = Math.floor(elapsed / 150);
		const boil = (0.55 / scale) * Math.min(1, scale * 2.2);
		const alive = Math.max(0, Math.min(1, (elapsed - BUILD_MS) / 900));

		// An untouched line, as one stroke (traced up to where the build has got).
		const trace = (pen: CanvasRenderingContext2D, line: Line, dy: number) => {
			const local = build >= 1 ? 1 : (build - line.start * 0.92) / line.dur;
			if (local <= 0) return;
			const { a, n } = line;
			const target = local >= 1 ? Infinity : line.len * local;
			for (let j = 0; j < n; j++) {
				const i = a + j;
				let x = X[i];
				let y = Y[i];
				let last = false;
				if (j > 0 && CUM[i] > target) {
					const f = (target - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1);
					x = X[i - 1] + (x - X[i - 1]) * f;
					y = Y[i - 1] + (y - Y[i - 1]) * f;
					last = true;
				}
				const k = line.seed + (last ? n : j) * 3.7 + boilFrame * 17.3;
				x += hash(k) * boil;
				y += hash(k + 51.7) * boil;
				if (alive > 0 && (SWX[i] !== 0 || SWY[i] !== 0)) {
					const s = Math.sin(SWK[i] - time * 1.5) * alive;
					x += SWX[i] * s;
					y += SWY[i] * s;
				}
				const px = offX + x * scale;
				const py = offY + (y + dy) * scale;
				if (j === 0) {
					pen.moveTo(px, py);
					if (n === 1 || line.len === 0) pen.lineTo(px + 0.01, py);
				} else {
					pen.lineTo(px, py);
				}
				if (last) break;
			}
		};
		const strokeGroups = (pen: CanvasRenderingContext2D, pick: (line: Line) => boolean) => {
			pen.lineCap = 'round';
			pen.lineJoin = 'round';
			pen.strokeStyle = INK;
			for (const g of groups) {
				let any = false;
				for (const line of g.lines) {
					if (!pick(line)) continue;
					if (!any) {
						pen.lineWidth = g.lw;
						pen.beginPath();
						any = true;
					}
					trace(pen, line, 0);
				}
				if (any) pen.stroke();
			}
		};

		// Ink between a point that stays and one that runs. A straight segment would be a
		// stiff diagonal; liquid leaves the higher point sideways and hangs straight down
		// into the lower one, thick where it lets go and thin along the neck.
		const neck = (lw: number, stretch: number, ax: number, ay: number, bx: number, by: number) => {
			if (stretch < 1.3 || Math.abs(by - ay) < 2) {
				seg(lw, ax, ay, bx, by);
				return;
			}
			const down = by >= ay;
			const ux = down ? ax : bx;
			const uy = down ? ay : by;
			const lx = down ? bx : ax;
			const ly = down ? by : ay;
			const thin = Math.max(0.36, Math.min(1, 1.3 / Math.sqrt(stretch)));
			if (Math.abs(lx - ux) < 1.5) {
				// straight down: nothing to bend, two pieces are enough for the taper
				const my = (uy + ly) / 2;
				seg(lw * (thin + (1 - thin) * 0.45), ux, uy, (ux + lx) / 2, my);
				seg(lw * thin, (ux + lx) / 2, my, lx, ly);
				return;
			}
			const kx = ux + (lx - ux) * 0.92; // the bend
			const ky = uy + (ly - uy) * 0.08;
			const parts = Math.max(3, Math.min(7, Math.ceil((Math.abs(lx - ux) + ly - uy) / 6)));
			let qx = ux;
			let qy = uy;
			for (let p = 1; p <= parts; p++) {
				const t = p / parts;
				const m = 1 - t;
				const nx = m * m * ux + 2 * m * t * kx + t * t * lx;
				const ny = m * m * uy + 2 * m * t * ky + t * t * ly;
				const mid = 1 - (p - 0.5) / parts;
				seg(lw * (thin + (1 - thin) * mid * mid * mid), qx, qy, nx, ny);
				qx = nx;
				qy = ny;
			}
		};
		// A point on its own: a dot, or a drop with a short tail behind it
		// (above when it falls, below when it climbs).
		const drop = (lw: number, i: number, x: number, y: number) => {
			const moving = STATE[i] === WET || STATE[i] === RISING;
			const tail = moving ? Math.min(26, Math.abs(VY[i]) * 0.018) * scale * (VY[i] < 0 ? -1 : 1) : 0;
			if (Math.abs(tail) < 1.5) {
				seg(lw, x, y, x + 0.01, y);
				return;
			}
			seg(lw * 0.4, x, y - tail, x, y - tail * 0.5);
			seg(lw * 0.75, x, y - tail * 0.5, x, y);
			seg(lw * 1.4, x, y, x + 0.01, y);
		};

		// A line with melted points, piece by piece: wet ink gathers into drips, hangs
		// by a neck, then snaps; the tip of a drip is a bead.
		const pieces = (line: Line) => {
			const { a, n } = line;
			let px = 0;
			let py = 0;
			let prevShown = false;
			let prevTied = false;
			for (let j = 0; j < n; j++) {
				const i = a + j;
				const st = STATE[i];
				const shown = st < LANDED;
				let cx = 0;
				let cy = 0;
				let tied = false;
				if (shown) {
					const k = line.seed + j * 3.7 + boilFrame * 17.3;
					let x = X[i] + hash(k) * boil;
					let y = Y[i] + hash(k + 51.7) * boil;
					if (st === DRY) {
						if (alive > 0 && (SWX[i] !== 0 || SWY[i] !== 0)) {
							const s = Math.sin(SWK[i] - time * 1.5) * alive;
							x += SWX[i] * s;
							y += SWY[i] * s;
						}
					} else {
						x += DX[i];
					}
					cx = offX + x * scale;
					cy = offY + (y + DY[i]) * scale;
					if (prevShown) {
						const rest = Math.max(3, CUM[i] - CUM[i - 1]) * scale;
						const stretch = Math.hypot(cx - px, cy - py) / rest;
						if (stretch <= BREAK_AT) {
							neck(line.lw, stretch, px, py, cx, cy);
							tied = true;
						}
					}
					// ahead of its neighbours on the line: the tip of a drip (the lowest point
					// when it falls, the highest when it climbs)
					const way = st === WET ? 1 : -1;
					if (
						st !== DRY && DY[i] > 5 &&
						(j === 0 || STATE[i - 1] >= LANDED || (DY[i] - DY[i - 1]) * way >= 0) &&
						(j === n - 1 || STATE[i + 1] >= LANDED || (DY[i] - DY[i + 1]) * way > 0)
					) {
						seg(line.lw * 1.75, cx, cy, cx + 0.01, cy);
					}
				}
				if (prevShown && !prevTied && !tied) drop(line.lw, i - 1, px, py);
				px = cx;
				py = cy;
				prevShown = shown;
				prevTied = tied;
			}
			if (prevShown && !prevTied) drop(line.lw, a + n - 1, px, py);
		};

		if (build < 1) {
			// while it is being traced: everything at once, on the top canvas
			ctx!.clearRect(0, 0, width, height);
			strokeGroups(ctx!, () => true);
			split = false;
			return;
		}

		// the layer: lines that only tremble
		if (layerFrame !== boilFrame || layerDirty) {
			layerFrame = boilFrame;
			layerDirty = false;
			lctx!.clearRect(0, 0, width, height);
			strokeGroups(lctx!, (line) => !line.sway && !line.drip && !line.wet && !line.gone);
			for (const line of body.lines) {
				if (!line.wet && line.gone && line.gone < line.n && !line.sway && !line.drip) pieces(line);
			}
			flush(lctx!);
		}

		// the top canvas: hair, drops and running ink
		const running = body.wetCount > 0 || body.risingCount > 0;
		if (!split || running || topDirty) {
			ctx!.clearRect(0, 0, width, height);
			split = true;
			topDirty = running;
		} else {
			for (const [x0, y0, x1, y1] of body.live) {
				ctx!.clearRect(offX + x0 * scale - 2, offY + y0 * scale - 2, (x1 - x0) * scale + 4, (y1 - y0) * scale + 4);
			}
		}
		strokeGroups(ctx!, (line) => line.sway && !line.drip && !line.wet && !line.gone);

		// drops fall and fade, in a loop
		ctx!.lineCap = 'round';
		ctx!.lineJoin = 'round';
		ctx!.strokeStyle = INK;
		for (const line of dripLines) {
			if (line.wet || line.gone) continue;
			const d = line.drip!;
			const u = (time / d.period + d.phase + (line.late ? 0.5 : 0)) % 1;
			ctx!.globalAlpha = 1 - alive + alive * Math.sin(Math.PI * u);
			ctx!.lineWidth = line.lw;
			ctx!.beginPath();
			trace(ctx!, line, (u - 0.5) * d.fall * alive);
			ctx!.stroke();
		}
		ctx!.globalAlpha = 1;

		for (const line of body.lines) {
			if (line.wet || (line.gone && line.gone < line.n && (line.sway || line.drip))) pieces(line);
		}
		flush(ctx!);
	}

	function drawPuddle(now: number) {
		const frame = Math.floor((now - t0) / 150);
		if (pool.empty) {
			// wipe it once, then leave the strip alone
			if (puddleFrame !== -2) pctx!.clearRect(0, 0, width, strip);
			puddleFrame = -2;
			return;
		}
		if (!pool.moving && frame === puddleFrame) return;
		puddleFrame = frame;
		pctx!.clearRect(0, 0, width, strip);
		pool.draw(pctx!, width, strip / 2, strip * 0.4, frame, INK);
	}

	// ---------- the pointer ----------
	const coarse = window.matchMedia('(pointer: coarse)').matches;
	let last: { x: number; y: number; t: number } | null = null;
	let lastTouch = { x: body.w / 2, y: body.h / 2 };
	let lastWet = 0;

	function touchAt(clientX: number, clientY: number, t: number) {
		if (state !== 'alive') {
			last = null;
			return;
		}
		const rect = stage.getBoundingClientRect();
		const x = clientX - rect.left;
		const y = clientY - rect.top;
		if (x < -30 || y < -30 || x > rect.width + 30 || y > rect.height + 30) {
			last = null;
			return;
		}
		// a round eraser of a fixed size, stamped all along the way so a fast move leaves no gap
		const from = last && t - last.t < 140 ? last : null;
		const dist = from ? Math.hypot(x - from.x, y - from.y) : 0;
		const r = coarse ? ERASER_PX * 1.3 : ERASER_PX;
		const steps = from ? Math.min(80, Math.ceil(dist / (r * 0.3))) : 1;
		const now = performance.now();
		for (let k = 1; k <= steps; k++) {
			const f = k / steps;
			const sx = from ? from.x + (x - from.x) * f : x;
			const sy = from ? from.y + (y - from.y) * f : y;
			if (body.wetAt((sx - offX) / scale, (sy - offY) / scale, r / scale, now)) {
				layerDirty = true;
				lastWet = now;
			}
		}
		lastTouch = { x: (x - offX) / scale, y: (y - offY) / scale };
		last = { x, y, t };
	}

	window.addEventListener('pointermove', (e) => {
		if (e.pointerType !== 'touch') touchAt(e.clientX, e.clientY, e.timeStamp);
	}, { passive: true });
	// A finger melts what it crosses, also while it scrolls the page. Never blocks the scroll.
	const finger = (e: TouchEvent) => {
		const touch = e.touches[0];
		if (touch) touchAt(touch.clientX, touch.clientY, e.timeStamp);
	};
	window.addEventListener('touchstart', (e) => {
		last = null;
		finger(e);
	}, { passive: true });
	window.addEventListener('touchmove', finger, { passive: true });

	// ---------- time ----------
	const onLand = (x: number, share: number) => pool.add((offX + x * scale) / width, share);
	const onReturn = (x: number, share: number) => {
		// (in a rise the whole puddle is drunk at once, see `pool.level` below)
		if (state !== 'rise') pool.take((offX + x * scale) / width, share);
	};
	let collapseAt = 0;
	let restUntil = 0;

	function advance(now: number, dt: number) {
		if (state !== 'build' && state !== 'pool') {
			if (body.step(dt, now, onLand, onReturn)) layerDirty = true;
		}
		if (state === 'rise') pool.level = Math.max(0, body.puddled); // the puddle is drunk as the ink leaves it
		if (state === 'build' ? now - t0 >= BUILD_MS : state === 'rise' && !body.returning && !body.risingCount) {
			if (state === 'rise') pool.clear();
			state = 'alive';
			lastWet = now;
			puddleFrame = -1;
			fetchArt((index + 1) % DRAWINGS.length);
		}
		if (state === 'alive') {
			if (body.released >= MELT_ALL_AT) {
				body.collapse(lastTouch.x, lastTouch.y, now);
				state = 'collapse';
				collapseAt = now;
				layerDirty = true;
				fetchArt((index + 1) % DRAWINGS.length);
			} else if (HEAL_AFTER_MS && body.landedCount && !body.wetCount && !body.returning && !body.risingCount && now - lastWet > HEAL_AFTER_MS) {
				body.heal(now);
			}
		}
		if (state === 'collapse' && (!body.wetCount || now - collapseAt > 3600)) {
			body.landAll(onLand);
			state = 'pool';
			restUntil = now + POOL_REST_MS;
			layerDirty = true;
		}
		if (state === 'pool' && now >= restUntil) {
			// the next drawing; if it cannot be loaded, the same one grows back
			let next = (index + 1) % DRAWINGS.length;
			if (!arts[next] && now - restUntil > 4000) next = index;
			const art = arts[next];
			if (art) {
				index = next;
				def = DRAWINGS[index];
				// where the puddle is, in the units of the new drawing: its ink starts there
				const fitted = Math.min(width / art.w, (height * FLOOR) / art.h);
				const puddleAt = pool.shape();
				body = new Body(art, def, {
					at: now,
					x: (puddleAt.x * width - (width - art.w * fitted) / 2) / fitted,
					half: (puddleAt.half * width) / fitted,
				});
				lastTouch = { x: body.w / 2, y: body.h / 2 };
				last = null;
				fit();
				lctx!.clearRect(0, 0, width, height);
				t0 = now - BUILD_MS; // nothing to trace: the ink finds its own way up
				state = 'rise';
			}
		}
		// once it has all come down, the blots run together into one pool
		if (state !== 'build' && state !== 'alive') pool.gather = Math.min(1, pool.gather + dt / 1.1);
		pool.update(dt);
	}

	// The canvas replaces the SVG in the same frame it first paints, so there is no blank moment.
	function paint(now: number) {
		draw(now);
		drawPuddle(now);
		if (!isLive && width >= 2) {
			isLive = true;
			stage.classList.add('is-live');
		}
	}

	let raf = 0;
	let visible = true;
	let lastNow = 0;
	function tick(now: number) {
		advance(now, Math.min(0.05, Math.max(0, (now - lastNow) / 1000)));
		lastNow = now;
		paint(now);
		if (visible) raf = requestAnimationFrame(tick);
	}

	new IntersectionObserver((entries) => {
		const was = visible;
		visible = entries.some((entry) => entry.isIntersecting);
		if (visible && !was) {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(tick);
		}
	}, { threshold: 0 }).observe(stage);

	new ResizeObserver(() => {
		if (resize()) paint(performance.now());
	}).observe(stage);

	requestAnimationFrame((now) => {
		t0 = playBuild ? now : now - BUILD_MS;
		lastNow = now;
		resize();
		tick(now);
	});
}
