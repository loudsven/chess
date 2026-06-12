import type { PromotedPieceType } from '../types/move'

export const PROMOTED_PIECE_TYPES: PromotedPieceType[] = [
	'queen',
	'knight',
	'rook',
	'bishop',
] as const
