import type { Shift } from '../types/move'

export const KNIGHT_SHIFTS: Shift[] = [
	{ file: -2, rank: 1 },
	{ file: -2, rank: -1 },
	{ file: -1, rank: 2 },
	{ file: -1, rank: -2 },
	{ file: 1, rank: 2 },
	{ file: 1, rank: -2 },
	{ file: 2, rank: 1 },
	{ file: 2, rank: -1 },
]
