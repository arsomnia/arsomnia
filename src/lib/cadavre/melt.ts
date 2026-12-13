// One drawing as ink that can melt: every point of every line knows whether it is dry,
// running down, in the puddle, or coming back. No canvas here, only the ink itself.
import type { Art, Box, Drawing, Drip } from './drawings';

export const DRY = 0;
export const WET = 1; // released: waits a beat, then runs down
export const LANDED = 2; // in the puddle
export const RETURNING = 3; // in the puddle, about to be redrawn

export type Line = {
	a: number; // first point
	n: number; // number of points
	w: number; // pen width, drawing units
	lw: number; // pen width on screen, set by the stage
	len: number;
	start: number; // when it starts being traced (0…1 of the build)
	dur: number;
	seed: number;
	sway: boolean;
	drip: Drip | null;
	late: boolean; // a drop that falls half a period later
	wet: number; // points running down
	gone: number; // points in the puddle
};

/** Cheap, deterministic noise in −0.5…0.5. */
export function hash(n: number) {
	const s = Math.sin(n * 12.9898) * 43758.5453;
	return s - Math.floor(s) - 0.5;
}

const CELL = 48; // drawing units: grid used to find the points under the pointer
const MAX_STEP = 5; // longer segments are cut, so the eraser leaves a clean round edge
const DRIP_EVERY = 26; // wet ink gathers into a drip about this often along a line
const inside = (b: Box, x0: number, y0: number, x1: number, y1: number) => x0 > b[0] && y0 > b[1] && x1 < b[2] && y1 < b[3];

export class Body {
	readonly w: number;
	readonly h: number;
	readonly lines: Line[] = [];
	/** Areas (drawing units) where something moves on its own: hair, drops. */
	readonly live: Box[] = [];
	/** The usual pen width of this drawing (drawing units): half of its line length is thinner. */
	readonly typical: number;

	readonly X: Float32Array; // where the point was drawn
	readonly Y: Float32Array;
	readonly CUM: Float32Array; // length along its line
	readonly DY: Float32Array; // how far it has run down
	readonly STATE: Uint8Array;
	readonly SWX: Float32Array; // sway: how far, and which way
	readonly SWY: Float32Array;
	readonly SWK: Float32Array; // sway: where in the wave
	readonly CX: Float32Array; // the drip it gathers into: melting ink drifts to this x
	readonly VY: Float32Array; // how fast it is running down
	private readonly T: Float64Array; // when it starts to fall, or to come back
	private readonly RATE: Float32Array; // the middle of a drip runs faster than its sides
	private readonly LAG: Float32Array; // …and lets go sooner (ms)
	private readonly SHARE: Float32Array; // its part of all the ink
	private readonly OWNER: Int32Array;
	private readonly cols: number;
	private readonly rows: number;
	private readonly cellStart: Int32Array;
	private readonly cellItems: Int32Array;

	/** How much of the ink is melted, 0…1. */
	released = 0;
	wetCount = 0;
	landedCount = 0;
	returning = 0;
	private hurry = false;

	/** `rise`: lines are traced from the ground up (a drawing growing out of the puddle). */
	constructor(art: Art, def: Drawing, rise: boolean) {
		this.w = art.w;
		this.h = art.h;
		const xs: number[] = [];
		const ys: number[] = [];
		const cum: number[] = [];
		const owner: number[] = [];
		const live = [...def.sway, ...def.drips].map(() => [Infinity, Infinity, -Infinity, -Infinity]);

		art.paths.forEach((raw, index) => {
			const count = (raw.length - 1) / 2;
			let pts: number[] = [];
			for (let i = 0; i < count; i++) {
				const x = raw[1 + i * 2];
				const y = raw[2 + i * 2];
				if (i > 0) {
					const px = raw[i * 2 - 1];
					const py = raw[i * 2];
					const d = Math.hypot(x - px, y - py);
					const parts = d > MAX_STEP ? Math.ceil(d / (MAX_STEP * 0.75)) : 1;
					for (let k = 1; k < parts; k++) pts.push(px + ((x - px) * k) / parts, py + ((y - py) * k) / parts);
				}
				pts.push(x, y);
			}
			if (rise && pts[1] < pts[pts.length - 1]) {
				const flipped: number[] = [];
				for (let i = pts.length - 2; i >= 0; i -= 2) flipped.push(pts[i], pts[i + 1]);
				pts = flipped;
			}
			const n = pts.length / 2;
			const a = xs.length;
			let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
			let len = 0;
			for (let i = 0; i < n; i++) {
				const x = pts[i * 2];
				const y = pts[i * 2 + 1];
				if (i > 0) len += Math.hypot(x - pts[i * 2 - 2], y - pts[i * 2 - 1]);
				xs.push(x);
				ys.push(y);
				cum.push(len);
				owner.push(index);
				minX = Math.min(minX, x); maxX = Math.max(maxX, x);
				minY = Math.min(minY, y); maxY = Math.max(maxY, y);
			}
			const jitter = ((index * 7919) % 97) / 97;
			let drip: Drip | null = null;
			def.drips.forEach((d, k) => {
				if (drip || !inside(d.box, minX, minY, maxX, maxY)) return;
				drip = d;
				const box = live[def.sway.length + k];
				box[0] = Math.min(box[0], minX - 4); box[2] = Math.max(box[2], maxX + 4);
				box[1] = Math.min(box[1], minY - d.fall / 2 - 4); box[3] = Math.max(box[3], maxY + d.fall / 2 + 4);
			});
			this.lines.push({
				a, n, len,
				w: raw[0],
				lw: 1,
				start: ((rise ? art.h - maxY : minY) / art.h) * 0.7 + jitter * 0.05,
				dur: Math.max(0.04, Math.min(0.25, len / 900)),
				seed: index * 131,
				sway: false,
				drip,
				late: !!drip && (drip as Drip).split !== undefined && raw[2] > (drip as Drip).split!,
				wet: 0,
				gone: 0,
			});
		});

		// the usual pen: the median width along the lines (specks and joints left out)
		const pens = this.lines.filter((line) => line.len >= 12).sort((p, q) => p.w - q.w);
		let half = pens.reduce((sum, line) => sum + line.len, 0) / 2;
		let typical = pens.length ? pens[pens.length - 1].w : 1;
		for (const line of pens) {
			half -= line.len;
			if (half <= 0) {
				typical = line.w;
				break;
			}
		}
		this.typical = typical;

		const total = xs.length;
		this.X = Float32Array.from(xs);
		this.Y = Float32Array.from(ys);
		this.CUM = Float32Array.from(cum);
		this.OWNER = Int32Array.from(owner);
		this.DY = new Float32Array(total);
		this.VY = new Float32Array(total);
		this.T = new Float64Array(total).fill(Infinity);
		this.STATE = new Uint8Array(total);
		this.RATE = new Float32Array(total);
		this.LAG = new Float32Array(total);
		this.CX = new Float32Array(total);
		this.SHARE = new Float32Array(total);
		this.SWX = new Float32Array(total);
		this.SWY = new Float32Array(total);
		this.SWK = new Float32Array(total);

		// what each point weighs, how fast it runs, how it sways
		let ink = 0;
		for (const line of this.lines) ink += (line.len + line.w * 0.5) * line.w;
		for (const line of this.lines) {
			const { a, n } = line;
			let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
			for (let i = a; i < a + n; i++) {
				const before = i > a ? this.CUM[i] - this.CUM[i - 1] : 0;
				const after = i < a + n - 1 ? this.CUM[i + 1] - this.CUM[i] : 0;
				this.SHARE[i] = (((before + after) / 2 + (line.w * 0.5) / n) * line.w) / ink;
				minX = Math.min(minX, this.X[i]); maxX = Math.max(maxX, this.X[i]);
				minY = Math.min(minY, this.Y[i]); maxY = Math.max(maxY, this.Y[i]);
			}
			// Drips: the line is cut into stretches; each gathers towards its middle, which
			// lets go first and runs fastest. That is what makes fingers instead of rain.
			const count = Math.max(1, Math.round(line.len / DRIP_EVERY));
			const stretch = line.len / count || 1;
			let j = a;
			for (let d = 0; d < count; d++) {
				const mid = (d + 0.5) * stretch;
				while (j < a + n - 1 && this.CUM[j + 1] < mid) j++;
				const f = j < a + n - 1 ? (mid - this.CUM[j]) / (this.CUM[j + 1] - this.CUM[j] || 1) : 0;
				const midX = this.X[j] + (j < a + n - 1 ? (this.X[j + 1] - this.X[j]) * f : 0);
				const vigour = 0.6 + (hash(line.seed * 0.37 + d * 5.1) + 0.5) * 0.8;
				for (let i = a; i < a + n; i++) {
					const t = (this.CUM[i] - mid) / (stretch / 2);
					if (t < -1 || t > 1.0001) continue;
					const centre = 1 - t * t;
					this.RATE[i] = 0.4 + 1.15 * centre * vigour;
					this.LAG[i] = 45 * t * t;
					this.CX[i] = midX + hash(i * 2.11) * line.w * 0.7;
				}
			}
			if (line.drip) continue;
			def.sway.forEach((s, k) => {
				if (s.whole && !inside(s.box, minX, minY, maxX, maxY)) return;
				const [gx, gy] = s.grow;
				for (let i = a; i < a + n; i++) {
					const x = this.X[i];
					const y = this.Y[i];
					const along = (x - s.root[0]) * gx + (y - s.root[1]) * gy;
					let reach = Math.max(0, along / s.span);
					if (!s.whole) {
						const edge = Math.min(x - s.box[0], s.box[2] - x, y - s.box[1], s.box[3] - y);
						reach = Math.min(1, reach) * Math.max(0, Math.min(1, edge / 14));
					}
					if (reach <= 0.01) continue;
					// across the strand, so it waves from side to side
					this.SWX[i] = -gy * s.amp * reach;
					this.SWY[i] = gx * s.amp * reach;
					this.SWK[i] = (x * gx + y * gy) * 0.011 + (s.whole ? line.seed : (x * -gy + y * gx) * 0.02);
					line.sway = true;
					const box = live[k];
					box[0] = Math.min(box[0], x - s.amp - 4); box[2] = Math.max(box[2], x + s.amp + 4);
					box[1] = Math.min(box[1], y - s.amp - 4); box[3] = Math.max(box[3], y + s.amp + 4);
				}
			});
		}
		for (const box of live) if (box[0] < box[2]) this.live.push(box as unknown as Box);

		// grid of points, to find the ones under the pointer quickly
		this.cols = Math.ceil(art.w / CELL) + 1;
		this.rows = Math.ceil(art.h / CELL) + 1;
		const cellOf = (i: number) =>
			Math.max(0, Math.min(this.rows - 1, Math.floor(this.Y[i] / CELL))) * this.cols +
			Math.max(0, Math.min(this.cols - 1, Math.floor(this.X[i] / CELL)));
		this.cellStart = new Int32Array(this.cols * this.rows + 1);
		for (let i = 0; i < total; i++) this.cellStart[cellOf(i) + 1]++;
		for (let c = 0; c < this.cols * this.rows; c++) this.cellStart[c + 1] += this.cellStart[c];
		this.cellItems = new Int32Array(total);
		const fill = this.cellStart.slice(0, -1);
		for (let i = 0; i < total; i++) this.cellItems[fill[cellOf(i)]++] = i;
	}

	private release(i: number, at: number) {
		this.STATE[i] = WET;
		this.T[i] = at + this.LAG[i];
		this.VY[i] = 150 * this.RATE[i]; // already moving: the ink answers at once
		this.lines[this.OWNER[i]].wet++;
		this.wetCount++;
		this.released += this.SHARE[i];
	}

	/** Melts the dry ink within `r` of a point: a clean circle, at once. */
	wetAt(x: number, y: number, r: number, now: number) {
		const c0 = Math.max(0, Math.floor((x - r) / CELL));
		const c1 = Math.min(this.cols - 1, Math.floor((x + r) / CELL));
		const r0 = Math.max(0, Math.floor((y - r) / CELL));
		const r1 = Math.min(this.rows - 1, Math.floor((y + r) / CELL));
		let hit = false;
		for (let row = r0; row <= r1; row++) {
			for (let col = c0; col <= c1; col++) {
				const cell = row * this.cols + col;
				for (let k = this.cellStart[cell]; k < this.cellStart[cell + 1]; k++) {
					const i = this.cellItems[k];
					if (this.STATE[i] !== DRY) continue;
					const dx = this.X[i] - x;
					const dy = this.Y[i] - y;
					const d2 = dx * dx + dy * dy;
					if (d2 > r * r) continue;
					this.release(i, now + (hash(i * 1.37) + 0.5) * 30);
					hit = true;
				}
			}
		}
		return hit;
	}

	/** Everything left melts, spreading out from a point. */
	collapse(x: number, y: number, now: number) {
		this.hurry = true;
		const far = Math.max(Math.hypot(x, y), Math.hypot(this.w - x, y), Math.hypot(x, this.h - y), Math.hypot(this.w - x, this.h - y));
		for (let i = 0; i < this.STATE.length; i++) {
			if (this.STATE[i] === RETURNING) {
				this.STATE[i] = LANDED;
				this.returning--;
				this.landedCount++;
			}
			if (this.STATE[i] !== DRY) continue;
			const d = Math.hypot(this.X[i] - x, this.Y[i] - y);
			this.release(i, now + (d / far) * 380 + (hash(i * 1.37) + 0.5) * 80);
		}
	}

	private land(i: number, line: Line, onLand: (x: number, share: number) => void) {
		this.STATE[i] = LANDED;
		line.wet--;
		line.gone++;
		this.wetCount--;
		this.landedCount++;
		onLand(this.X[i], this.SHARE[i]);
	}

	/** Whatever is still running lands at once. */
	landAll(onLand: (x: number, share: number) => void) {
		for (const line of this.lines) {
			if (!line.wet) continue;
			for (let i = line.a; i < line.a + line.n; i++) if (this.STATE[i] === WET) this.land(i, line, onLand);
		}
	}

	/** The ink in the puddle is drawn back, from the ground up. */
	heal(now: number) {
		let top = Infinity;
		let bottom = -Infinity;
		for (let i = 0; i < this.STATE.length; i++) {
			if (this.STATE[i] !== LANDED) continue;
			top = Math.min(top, this.Y[i]);
			bottom = Math.max(bottom, this.Y[i]);
		}
		for (let i = 0; i < this.STATE.length; i++) {
			if (this.STATE[i] !== LANDED) continue;
			this.STATE[i] = RETURNING;
			this.T[i] = now + ((bottom - this.Y[i]) / (bottom - top + 1)) * 900 + (hash(i * 1.37) + 0.5) * 140;
			this.landedCount--;
			this.returning++;
		}
	}

	/** One step of running ink. Returns true if a point landed or came back. */
	step(dt: number, now: number, onLand: (x: number, share: number) => void, onReturn: (x: number, share: number) => void) {
		let changed = false;
		// it lets go at once and runs fast; the longer it runs, the faster
		const pull = this.hurry ? 3000 : 1700;
		const drag = 1.1;
		const floor = this.h - 2;
		if (this.wetCount > 0) {
			for (const line of this.lines) {
				if (!line.wet) continue;
				for (let i = line.a; i < line.a + line.n; i++) {
					if (this.STATE[i] !== WET || now < this.T[i]) continue;
					const rate = (this.hurry ? Math.max(0.9, this.RATE[i]) : this.RATE[i]) + (now - this.T[i]) * 0.0006;
					this.VY[i] += (pull * rate - drag * this.VY[i]) * dt;
					this.DY[i] += this.VY[i] * dt;
					if (this.Y[i] + this.DY[i] >= floor) {
						this.land(i, line, onLand);
						changed = true;
					}
				}
			}
		}
		if (this.returning > 0) {
			for (const line of this.lines) {
				if (!line.gone) continue;
				for (let i = line.a; i < line.a + line.n; i++) {
					if (this.STATE[i] !== RETURNING || now < this.T[i]) continue;
					this.STATE[i] = DRY;
					this.DY[i] = 0;
					this.VY[i] = 0;
					this.T[i] = Infinity;
					line.gone--;
					this.returning--;
					this.released -= this.SHARE[i];
					onReturn(this.X[i], this.SHARE[i]);
					changed = true;
				}
			}
			if (!this.returning && !this.wetCount && !this.landedCount) this.released = 0;
		}
		return changed;
	}
}
