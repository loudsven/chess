import type { Coordinates } from './board'

export type MoveType = 'castle' | 'promotion' | 'double-step-pawn'
export type Move = {
	from: Coordinates
	to: Coordinates
	type?: MoveType
}
export type Shift = { file: number; rank: number }
