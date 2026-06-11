import type { Coordinates, PieceType } from './board'

export type MoveType = 'castle' | 'promotion' | 'double-step-pawn'
export type BaseMove = {
	from: Coordinates
	to: Coordinates
}
export type PromotedPieceType = Exclude<PieceType, 'pawn' | 'king'>

export type RegularMove = BaseMove & {
	type?: Exclude<MoveType, 'promotion'>
}

export type PromotionMove = BaseMove & {
	type: 'promotion'
	promotedPieceType?: PromotedPieceType
}

export type Move = RegularMove | PromotionMove

export type Shift = { file: number; rank: number }
