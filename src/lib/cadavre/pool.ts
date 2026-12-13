// The puddle: ink that has run down collects on the ground, right under where it fell.
// It is a row of flat blots that merge as they grow.
import { hash } from './melt';

const BINS = 40;
const TAU = Math.PI * 2;

export class Pool {
	private target = new Float32Array(BINS);
	private shown = new Float32Array(BINS);
	/** 1 = full, 0 = drained (the next drawing drinks the puddle as it grows). */
	level = 1;
	/** 0 = each blot stays where it fell; 1 = the ink has run together into one pool. */
	gather = 0;
	private hump = new Float32Array(BINS);
	moving = false;
	empty = true;

	private spread(fx: number, share: number) {
		const f = Math.max(0, Math.min(0.9999, fx)) * BINS - 0.5;
		const b = Math.floor(f);
		const t = f - b;
		const put = (bin: number, v: number) => {
			const k = Math.max(0, Math.min(BINS - 1, bin));
			this.target[k] = Math.max(0, this.target[k] + v);
		};
		put(b - 1, share * 0.15);
		put(b, share * 0.7 * (1 - t));
		put(b + 1, share * 0.7 * t);
		put(b + 2, share * 0.15);
	}

	/** `fx`: where across the stage (0…1). `share`: how much of the drawing's ink. */
	add(fx: number, share: number) {
		this.spread(fx, share);
		this.empty = false;
	}

	take(fx: number, share: number) {
		this.spread(fx, -share);
	}

	clear() {
		this.target.fill(0);
		this.shown.fill(0);
		this.level = 1;
		this.gather = 0;
		this.moving = false;
		this.empty = true;
	}

	/** Where the pool sits across the stage (0…1) and how far it reaches either side. */
	shape() {
		let total = 0;
		let centre = 0;
		for (let b = 0; b < BINS; b++) {
			total += this.target[b];
			centre += this.target[b] * (b + 0.5);
		}
		return { x: total ? centre / total / BINS : 0.5, half: 0.05 + 0.07 * Math.sqrt(total) };
	}

	update(dt: number) {
		if (this.empty) return;
		const k = 1 - Math.exp(-dt * 6);
		let moving = false;
		let any = false;
		if (this.gather > 0) {
			// the same ink as one pool: thick in the middle, thin at the ends.
			// As it is drunk it gets narrower, not just thinner.
			let total = 0;
			let centre = 0;
			for (let b = 0; b < BINS; b++) {
				total += this.target[b];
				centre += this.target[b] * b;
			}
			centre /= total || 1;
			total *= this.level;
			const spread = BINS * (0.05 + 0.07 * Math.sqrt(total));
			let sum = 0;
			for (let b = 0; b < BINS; b++) sum += this.hump[b] = Math.exp(-((b - centre) ** 2) / (2 * spread * spread));
			// (cut where it gets thin: no trail of specks at the ends)
			for (let b = 0; b < BINS; b++) this.hump[b] = this.hump[b] < 0.12 ? 0 : (this.hump[b] * total) / (sum || 1);
		}
		for (let b = 0; b < BINS; b++) {
			const goal = this.target[b] * (1 - this.gather) * this.level + this.hump[b] * this.gather;
			const d = goal - this.shown[b];
			if (Math.abs(d) > 1e-5) {
				// a pool being drunk shrinks smartly, or its ends would linger as specks
				this.shown[b] += d * (d < 0 && this.gather > 0 ? Math.min(1, k * 4) : k);
				moving = true;
			} else {
				this.shown[b] = goal;
			}
			if (this.shown[b] > 2e-5) any = true;
		}
		this.moving = moving;
		if (!any && !moving) this.empty = true;
	}

	/** Draws the puddle around the ground line `y`, never taller than `maxRy` either side. */
	draw(ctx: CanvasRenderingContext2D, width: number, y: number, maxRy: number, frame: number, ink: string) {
		const reach = width * 0.42;
		const pitch = width / BINS;
		ctx.fillStyle = ink;
		ctx.beginPath();
		for (let b = 0; b < BINS; b++) {
			const s = this.shown[b];
			if (s <= 2e-5) continue;
			const rx = Math.sqrt(s) * reach * (1 + hash(b * 7.1 + frame * 3.3) * 0.04);
			if (this.gather > 0 && rx < pitch * 0.45) continue; // one pool, no crumbs around it
			const ry = Math.min(maxRy * (0.5 + (hash(b * 1.9) + 0.5) * 0.25), rx * 0.3 + 0.8);
			const cx = (b + 0.5) * pitch + hash(b * 3.7) * pitch * 0.6;
			const cy = y + hash(b * 5.3) * ry * 0.3;
			ctx.moveTo(cx + rx, cy);
			ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
			// a stray drop beside the bigger blots
			if (s > 0.0015) {
				const side = hash(b * 9.1) > 0 ? 1 : -1;
				const dx = cx + side * rx * (1.2 + (hash(b * 2.3) + 0.5) * 0.45);
				const r = Math.max(0.8, rx * (0.07 + (hash(b * 4.9) + 0.5) * 0.08));
				ctx.moveTo(dx + r, cy + ry * 0.5);
				ctx.ellipse(dx, cy + ry * 0.5, r, Math.max(0.6, r * 0.35), 0, 0, TAU);
			}
		}
		ctx.fill();
	}
}
