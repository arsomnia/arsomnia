// The living drawing of the hero, on canvas.
//
//   build    the first drawing traces itself, top to bottom (once per session)
//   alive    the line trembles, hair waves, drops fall; the pointer melts what it touches
//   collapse enough is melted: all of it runs down
//   pool     the ink rests on the ground
//   rise     the ink climbs out of the puddle in streams and settles into the next drawing
//
// It rests: after 5 s with nobody near and nothing moving, the idle motion settles and the
// loop stops until a pointer or a finger comes near again (WCAG 2.2.2, and the battery).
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
const REST_AFTER_MS = 5000; // nobody near and nothing moving this long: the drawing settles
const NEAR_PX = 120; // a pointer this close to the drawing counts as near
const CALM_OUT_S = 1; // seconds to settle
const CALM_IN_S = 0.4; // seconds to wake up
const DENSITY = [2, 1.5, 1]; // pixel density, stepped down on a slow device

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

	// Windows high contrast: the ink takes the system's text colour, or it could vanish
	// on a dark background.
	const forced = window.matchMedia('(forced-colors: active)');
	let ink = INK;
	const pickInk = () => {
		ink = forced.matches ? getComputedStyle(stage).color || 'CanvasText' : INK;
	};
	pickInk();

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
	const next = () => (index + 1) % DRAWINGS.length;
	// With data saver on, the next drawing is only fetched when it is needed (the collapse).
	// Otherwise on the first touch: a visitor who never melts it never downloads it.
	const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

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
	let level = 0; // index in DENSITY: steps taken on a slow device (only ever goes down)
	const densityAt = (l: number) => Math.max(1, Math.min(DENSITY[l], window.devicePixelRatio || 1));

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
		const dpr = densityAt(level);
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
	let calm = 1; // 1 = alive, 0 = settled still

	// This frame's clock, set at the top of `draw` and read by the helpers below.
	let fBuild = 1;
	let fTime = 0;
	let fBoilFrame = 0;
	let fBoil = 0;
	let fAlive = 0;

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
		pen.strokeStyle = ink;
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

	// An untouched line, as one stroke (traced up to where the build has got).
	function trace(pen: CanvasRenderingContext2D, line: Line, dy: number) {
		const local = fBuild >= 1 ? 1 : (fBuild - line.start * 0.92) / line.dur;
		if (local <= 0) return;
		const { X, Y, CUM, SWX, SWY, SWK } = body;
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
			if (fBoil) {
				const k = line.seed + (last ? n : j) * 3.7 + fBoilFrame * 17.3;
				x += hash(k) * fBoil;
				y += hash(k + 51.7) * fBoil;
			}
			if (fAlive > 0 && (SWX[i] !== 0 || SWY[i] !== 0)) {
				const s = Math.sin(SWK[i] - fTime * 1.5) * fAlive;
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
	}

	function strokeGroups(pen: CanvasRenderingContext2D, pick: (line: Line) => boolean) {
		pen.lineCap = 'round';
		pen.lineJoin = 'round';
		pen.strokeStyle = ink;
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
	}
	const isStill = (line: Line) => !line.sway && !line.drip && !line.wet && !line.gone;
	const isSwaying = (line: Line) => line.sway && !line.drip && !line.wet && !line.gone;
	const everything = () => true;

	// Ink between a point that stays and one that runs. A straight segment would be a
	// stiff diagonal; liquid leaves the higher point sideways and hangs straight down
	// into the lower one, thick where it lets go and thin along the neck.
	function neck(lw: number, stretch: number, ax: number, ay: number, bx: number, by: number) {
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
	}

	// A point on its own: a dot, or a drop with a short tail behind it
	// (above when it falls, below when it climbs).
	function drop(lw: number, i: number, x: number, y: number) {
		const { STATE, VY } = body;
		const moving = STATE[i] === WET || STATE[i] === RISING;
		const tail = moving ? Math.min(26, Math.abs(VY[i]) * 0.018) * scale * (VY[i] < 0 ? -1 : 1) : 0;
		if (Math.abs(tail) < 1.5) {
			seg(lw, x, y, x + 0.01, y);
			return;
		}
		seg(lw * 0.4, x, y - tail, x, y - tail * 0.5);
		seg(lw * 0.75, x, y - tail * 0.5, x, y);
		seg(lw * 1.4, x, y, x + 0.01, y);
	}

	// A line with melted points, piece by piece: wet ink gathers into drips, hangs
	// by a neck, then snaps; the tip of a drip is a bead.
	function pieces(line: Line) {
		const { X, Y, CUM, DY, DX, STATE, SWX, SWY, SWK } = body;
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
				const k = line.seed + j * 3.7 + fBoilFrame * 17.3;
				let x = X[i] + hash(k) * fBoil;
				let y = Y[i] + hash(k + 51.7) * fBoil;
				if (st === DRY) {
					if (fAlive > 0 && (SWX[i] !== 0 || SWY[i] !== 0)) {
						const s = Math.sin(SWK[i] - fTime * 1.5) * fAlive;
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
	}

	function draw(now: number) {
		if (width < 2) return;
		const elapsed = now - t0;
		// settling: the idle motion fades out (and back in), it does not stop dead
		const ease = calm * calm * (3 - 2 * calm);
		fBuild = Math.min(1, elapsed / BUILD_MS);
		fTime = elapsed / 1000;
		fBoilFrame = Math.floor(elapsed / 150);
		fBoil = (0.55 / scale) * Math.min(1, scale * 2.2) * ease;
		fAlive = Math.max(0, Math.min(1, (elapsed - BUILD_MS) / 900)) * ease;

		if (fBuild < 1) {
			// while it is being traced: everything at once, on the top canvas
			ctx!.clearRect(0, 0, width, height);
			strokeGroups(ctx!, everything);
			split = false;
			return;
		}

		// the layer: lines that only tremble
		if (layerFrame !== fBoilFrame || layerDirty) {
			layerFrame = fBoilFrame;
			layerDirty = false;
			lctx!.clearRect(0, 0, width, height);
			strokeGroups(lctx!, isStill);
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
		strokeGroups(ctx!, isSwaying);

		// drops fall and fade, in a loop (settled: at their place, fully drawn)
		ctx!.lineCap = 'round';
		ctx!.lineJoin = 'round';
		ctx!.strokeStyle = ink;
		for (const line of dripLines) {
			if (line.wet || line.gone) continue;
			const d = line.drip!;
			const u = (fTime / d.period + d.phase + (line.late ? 0.5 : 0)) % 1;
			ctx!.globalAlpha = 1 - fAlive + fAlive * Math.sin(Math.PI * u);
			ctx!.lineWidth = line.lw;
			ctx!.beginPath();
			trace(ctx!, line, (u - 0.5) * d.fall * fAlive);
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
		pool.draw(pctx!, width, strip / 2, strip * 0.4, frame, ink);
	}

	// ---------- the pointer ----------
	const coarse = window.matchMedia('(pointer: coarse)').matches;
	let last: { x: number; y: number; t: number } | null = null;
	let lastTouch = { x: body.w / 2, y: body.h / 2 };
	let lastWet = 0;

	// `x`, `y`: in the stage's own pixels.
	function melt(x: number, y: number, t: number) {
		if (state !== 'alive') {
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
				if (!saveData) fetchArt(next());
			}
		}
		lastTouch = { x: (x - offX) / scale, y: (y - offY) / scale };
		last = { x, y, t };
	}

	function pointerAt(clientX: number, clientY: number, t: number) {
		if (!visible) return; // the hero is off screen: nothing to do, not even measure it
		const rect = stage.getBoundingClientRect();
		const x = clientX - rect.left;
		const y = clientY - rect.top;
		const away = Math.max(-x, x - rect.width, -y, y - rect.height);
		if (away > NEAR_PX) {
			last = null;
			return;
		}
		wake();
		if (away > 30) last = null;
		else melt(x, y, t);
	}

	window.addEventListener('pointermove', (e) => {
		if (e.pointerType !== 'touch') pointerAt(e.clientX, e.clientY, e.timeStamp);
	}, { passive: true });
	// A finger melts what it crosses, also while it scrolls the page. Never blocks the scroll.
	const finger = (e: TouchEvent) => {
		const touch = e.touches[0];
		if (touch) pointerAt(touch.clientX, touch.clientY, e.timeStamp);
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
		}
		if (state === 'alive') {
			if (body.released >= MELT_ALL_AT) {
				body.collapse(lastTouch.x, lastTouch.y, now);
				state = 'collapse';
				collapseAt = now;
				layerDirty = true;
				fetchArt(next());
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
			let upcoming = next();
			if (!arts[upcoming] && now - restUntil > 4000) upcoming = index;
			const art = arts[upcoming];
			if (art) {
				index = upcoming;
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

	// ---------- slow devices ----------
	// Frames that keep coming late lower the pixel density (2× → 1.5× → 1×), then the idle
	// motion is drawn at half rate (the melt never is). It only ever steps down in a visit.
	let slowFor = 0;
	let halfRate = false;
	let tuneFrom = performance.now() + 1500; // the page is still busy loading at first
	function tune(raw: number, now: number) {
		if (now < tuneFrom || raw <= 0 || raw > 0.25) return; // just woken, or back from another tab
		if (raw > 0.022) slowFor += raw;
		else if (raw < 0.0175) slowFor = Math.max(0, slowFor - raw);
		if (slowFor < 1) return;
		slowFor = 0;
		const lower = DENSITY.findIndex((_, l) => l > level && densityAt(l) < densityAt(level));
		if (lower >= 0) {
			level = lower;
			resize();
			tuneFrom = now + 500; // let the new size settle before judging again
		} else {
			halfRate = true;
		}
	}

	// ---------- the loop ----------
	let raf = 0;
	let visible = true;
	let sleeping = false;
	let lastNow = 0;
	let lastNear = performance.now();
	let skip = false;

	function tick(now: number) {
		const raw = (now - lastNow) / 1000;
		lastNow = now;
		const dt = Math.min(0.05, Math.max(0, raw));
		advance(now, dt);

		// Rest: nobody near and nothing moving for a while, the idle motion settles.
		const busy =
			state !== 'alive' || body.wetCount > 0 || body.risingCount > 0 || body.returning > 0 || body.landedCount > 0 || !pool.empty;
		if (busy) lastNear = now;
		const resting = now - lastNear > REST_AFTER_MS;
		calm = resting ? Math.max(0, calm - dt / CALM_OUT_S) : Math.min(1, calm + dt / CALM_IN_S);
		if (resting && calm === 0) {
			// settled: one last still frame, then nothing at all until someone comes near
			layerDirty = true;
			paint(now);
			sleeping = true;
			return;
		}

		tune(raw, now);
		skip = halfRate && !busy && !skip;
		if (!skip) paint(now);
		if (visible) raf = requestAnimationFrame(tick);
	}

	function start() {
		sleeping = false;
		lastNow = performance.now();
		cancelAnimationFrame(raf);
		raf = requestAnimationFrame(tick);
	}

	// Someone is near (or the drawing came back into view): the clock to rest starts again.
	function wake() {
		lastNear = performance.now();
		if (sleeping && visible) start();
	}

	new IntersectionObserver((entries) => {
		const was = visible;
		visible = entries.some((entry) => entry.isIntersecting);
		if (visible && !was) {
			lastNear = performance.now();
			start();
		}
	}, { threshold: 0 }).observe(stage);

	new ResizeObserver(() => {
		if (resize()) paint(performance.now());
		wake();
	}).observe(stage);

	forced.addEventListener?.('change', () => {
		pickInk();
		fit();
		paint(performance.now());
		wake();
	});

	requestAnimationFrame((now) => {
		t0 = playBuild ? now : now - BUILD_MS;
		lastNow = now;
		resize();
		tick(now);
	});
}
