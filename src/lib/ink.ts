// Build-time SVG paths from the CadavreExquis drawing data (src/data/cadavre*.json).
// Used by CadavreExquis (the whole first drawing) and InkFragment (a cropped part of any drawing).
// Server-side only: the JSON never reaches the browser through this file.
import art from '../data/cadavre.json';
import third from '../data/cadavre-3.json';

export type Box = readonly [x0: number, y0: number, x1: number, y1: number];
export type Stroke = { width: number; d: string };

export const drawing = { w: art.w, h: art.h } as const;

const sources = { first: art.paths as number[][], third: third.paths as number[][] };
export type Source = keyof typeof sources;

/** Named parts of the drawings, in drawing units (first: 1592 × 1231, third: 686 × 1231). */
export const fragments = {
	teeth: { from: 'first', box: [440, 0, 830, 240] }, // the toothy head at the top
	dancer: { from: 'first', box: [200, 540, 525, 845] }, // the skirt with the eye
	branches: { from: 'first', box: [760, 280, 1150, 470] }, // the branching arms, right side
	face: { from: 'first', box: [560, 270, 770, 470] }, // the woman's face
	sleeper: { from: 'first', box: [600, 790, 1060, 1200] }, // the lying head with its hair
	house: { from: 'third', box: [195, 775, 475, 1030] }, // the stone house with a face in the door, "home"
	boots: { from: 'third', box: [5, 1020, 370, 1225] }, // two laced walking boots
} as const satisfies Record<string, { from: Source; box: Box }>;

export type FragmentName = keyof typeof fragments;

const pair = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`;

/**
 * Paths grouped by stroke width (w × 0.82, the canvas width), as compact relative SVG path data.
 * With `box`, only paths whose bounding box touches it are kept. `from` picks the drawing (default: the first).
 */
export function inkStrokes(box?: Box, from: Source = 'first'): Stroke[] {
	const groups = new Map<number, string[]>();
	for (const raw of sources[from]) {
		const n = (raw.length - 1) / 2;
		if (box) {
			let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
			for (let i = 0; i < n; i++) {
				const x = raw[1 + i * 2];
				const y = raw[2 + i * 2];
				minX = Math.min(minX, x); maxX = Math.max(maxX, x);
				minY = Math.min(minY, y); maxY = Math.max(maxY, y);
			}
			if (maxX < box[0] || minX > box[2] || maxY < box[1] || minY > box[3]) continue;
		}
		const width = Math.round(raw[0] * 0.82 * 2) / 2;
		let x = Math.round(raw[1]);
		let y = Math.round(raw[2]);
		const steps: string[] = [];
		for (let i = 1; i < n; i++) {
			const nx = Math.round(raw[1 + i * 2]);
			const ny = Math.round(raw[2 + i * 2]);
			if (nx === x && ny === y) continue;
			steps.push(pair(nx - x, ny - y));
			x = nx;
			y = ny;
		}
		// A dot (or a line that rounds to one) still shows thanks to the round cap.
		const d =
			`M${pair(Math.round(raw[1]), Math.round(raw[2]))}` +
			(steps.length ? `l${steps.map((s, i) => (i && !s.startsWith('-') ? ' ' : '') + s).join('')}` : 'h0');
		const list = groups.get(width) ?? [];
		list.push(d);
		groups.set(width, list);
	}
	return [...groups.entries()].map(([width, ds]) => ({ width, d: ds.join('') }));
}
