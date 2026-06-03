import { KNIGHT_SHIFTS } from '../constants/moves'
import type { Coordinates } from '../types/board'
import type { GameState } from '../types/game-state'
import type { Move } from '../types/move'
import { isOccupiedByColor } from '../utils/board'
import { applyShift } from '../utils/moves'

export const generatePseudoLegalMoves = (
	from: Coordinates,
	state: GameState,
): Move[] => {
	const piece = state.board.get(from)!

	switch (piece.type) {
		case 'pawn':
			return []
		case 'bishop':
			return []
		case 'knight':
			return generateKnightPseudoLegalMoves(from, state)
		case 'rook':
			return []
		case 'queen':
			return []
		case 'king':
			return []
		default:
			return []
	}
}

export const generateKnightPseudoLegalMoves = (
	from: Coordinates,
	state: GameState,
): Move[] => {
	const moves: Move[] = []
	const { board } = state
	const knight = board.get(from)!

	for (const shift of KNIGHT_SHIFTS) {
		const candidate = applyShift(from, shift)
		if (candidate && !isOccupiedByColor(candidate, board, knight.color)) {
			moves.push({ from: from, to: candidate })
		}
	}
	return moves
}
