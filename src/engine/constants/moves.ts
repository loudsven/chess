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
export const ROOK_SHIFTS: Shift[] = [
	// Horizontal direction
	{ file: 1, rank: 0 }, // to the right
	{ file: -1, rank: 0 }, // to the left

	// Vertical direction
	{ file: 0, rank: 1 }, // to the top
	{ file: 0, rank: -1 }, // to the bottom
]
export const BISHOP_SHIFTS: Shift[] = [
	{ file: 1, rank: 1 }, // north-east
	{ file: -1, rank: 1 }, // north-west
	{ file: 1, rank: -1 }, // south-east
	{ file: -1, rank: -1 }, // south-west
]
export const PAWN_SHIFT: Shift = { file: 0, rank: 1 }
export const PAWN_ATTACK_SHIFTS: Shift[] = [
	{ file: -1, rank: 1 },
	{ file: 1, rank: 1 },
]
