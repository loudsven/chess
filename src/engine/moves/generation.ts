import { BISHOP_SHIFTS, KNIGHT_SHIFTS, ROOK_SHIFTS } from '../constants/moves'
import type { Coordinates } from '../types/board'
import type { GameState } from '../types/game-state'
import type { Move, Shift } from '../types/move'
import { getOppositeColor, isOccupiedByColor } from '../utils/board'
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
			return generateLongPiecePseudoLegalMoves(from, state)
		case 'knight':
			return generateKnightPseudoLegalMoves(from, state)
		case 'rook':
			return generateLongPiecePseudoLegalMoves(from, state)
		case 'queen':
			return generateLongPiecePseudoLegalMoves(from, state)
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

// rook, bishop and queen
export const generateLongPiecePseudoLegalMoves = (
	from: Coordinates,
	state: GameState,
): Move[] => {
	const moves: Move[] = []
	const { board } = state
	const piece = board.get(from)!
	let shifts: Shift[]

	switch (piece.type) {
		case 'rook':
			shifts = ROOK_SHIFTS
			break
		case 'bishop':
			shifts = BISHOP_SHIFTS
			break
		default:
			shifts = [...ROOK_SHIFTS, ...BISHOP_SHIFTS]
	}

	for (const shift of shifts) {
		let candidate = applyShift(from, shift)
		while (candidate) {
			if (isOccupiedByColor(candidate, board, piece.color)) {
				break
			} else if (
				isOccupiedByColor(candidate, board, getOppositeColor(piece.color))
			) {
				moves.push({ from, to: candidate })
				break
			} else {
				moves.push({ from, to: candidate })
				candidate = applyShift(candidate, shift)
			}
		}
	}

	return moves
}

export const generateKingPseudoLegalMoves = (
	from: Coordinates,
	state: GameState,
): Move[] => {
	const moves: Move[] = []
	const { board } = state
	const king = board.get(from)!
	const shifts = [...ROOK_SHIFTS, ...BISHOP_SHIFTS]

	for (const shift of shifts) {
		const candidate = applyShift(from, shift)
		if (candidate && !isOccupiedByColor(candidate, board, king.color)) {
			moves.push({ from, to: candidate })
		}
	}

	return moves
}
