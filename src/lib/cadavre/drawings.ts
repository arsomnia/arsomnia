// The hero's cadavres exquis: which drawings there are, and what moves in each one.
// The data files come from scripts/trace-drawing.mjs (the first one is older, hand-tuned).
import first from '../../data/cadavre.json';

export type Art = { w: number; h: number; paths: number[][] };
export type Box = readonly [x0: number, y0: number, x1: number, y1: number];

/** A part that waves like hair in water. Coordinates are drawing units. */
export type Sway = {
	/** Where the strands live. */
	box: Box;
	/** A point on the line the strands are rooted on: nothing moves there. */
	root: readonly [x: number, y: number];
	/** The way the strands grow (unit vector). They wave across it. */
	grow: readonly [x: number, y: number];
	/** Distance from the root at which the wave is at full strength. */
	span: number;
	amp: number;
	/** Only lines that sit entirely inside the box, each waving on its own (the first drawing). */
	whole?: boolean;
};

/** Ink drops that fall and fade, in a loop. */
export type Drip = {
	box: Box;
	fall: number;
	period: number;
	phase: number;
	/** Drops that start below this y fall half a period later. */
	split?: number;
};

export type Drawing = {
	id: string;
	/** Line weight next to the first drawing's: 1 = the same pen, lower = a finer one. */
	pen: number;
	sway: Sway[];
	drips: Drip[];
	load: () => Promise<Art>;
};

/** Where the ground is, as a fraction of the stage height. Ink pools there. */
export const FLOOR = 0.94;

export const firstArt = first as Art;

export const DRAWINGS: Drawing[] = [
	{
		id: 'sleeper',
		pen: 1,
		// the lying head's hair, flowing to the right
		sway: [{ box: [850, 790, Infinity, Infinity], root: [850, 0], grow: [1, 0], span: 740, amp: 7, whole: true }],
		// drops falling to the mouth
		drips: [{ box: [684, 728, 732, 814], fall: 44, period: 1.9, phase: 0, split: 770 }],
		load: async () => firstArt,
	},
	{
		id: 'kitty',
		pen: 0.83,
		// the curls hanging beside the face
		sway: [{ box: [186, 98, 258, 296], root: [0, 98], grow: [0, 1], span: 190, amp: 5 }],
		// ink dripping from the top of the page into the bowl
		drips: [
			{ box: [254, 2, 286, 46], fall: 16, period: 2.3, phase: 0 },
			{ box: [308, 4, 330, 34], fall: 20, period: 1.9, phase: 0.35 },
			{ box: [282, 38, 298, 58], fall: 12, period: 1.9, phase: 0.6 },
			{ box: [353, 6, 368, 22], fall: 22, period: 1.6, phase: 0.8 },
		],
		load: async () => (await import('../../data/cadavre-2.json')).default as Art,
	},
	{
		id: 'house',
		pen: 0.83,
		sway: [
			// the tuft of hair, like a flame
			{ box: [200, 2, 380, 162], root: [0, 162], grow: [0, -1], span: 150, amp: 4 },
			// whiskers, left and right
			{ box: [70, 200, 250, 300], root: [250, 0], grow: [-1, 0], span: 170, amp: 5 },
			{ box: [328, 200, 480, 300], root: [328, 0], grow: [1, 0], span: 150, amp: 5 },
			// the branch arms
			{ box: [10, 385, 160, 505], root: [160, 0], grow: [-1, 0], span: 150, amp: 5 },
			{ box: [455, 352, 628, 500], root: [455, 0], grow: [1, 0], span: 165, amp: 5 },
		],
		drips: [],
		load: async () => (await import('../../data/cadavre-3.json')).default as Art,
	},
];
