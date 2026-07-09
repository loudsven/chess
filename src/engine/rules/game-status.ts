import type { GameState, GameStatus } from '../types/game-state'
import { getOppositeColor, isLightCell } from '../utils/board'
import { generateAllValidMovesForColor, isKingInCheck } from './moves'

export const calculateGameStatus = (
	state: GameState,
	positionCount?: Map<string, number>,
): GameStatus => {
	const validMoves = generateAllValidMovesForColor(state, state.currentTurn)
	if (validMoves.length === 0) {
		if (isKingInCheck(state, state.currentTurn)) {
			return {
				isOver: true,
				reason: 'checkmate',
				winner: getOppositeColor(state.currentTurn),
			}
		}

		return {
			isOver: true,
			reason: 'stalemate',
			winner: null,
		}
	}

	if (hasInsufficientMaterial(state)) {
		return {
			isOver: true,
			reason: 'insufficient material',
			winner: null,
		}
	}

	if (state.halfMoveClock >= 100) {
		return {
			isOver: true,
			reason: 'fifty move rule',
			winner: null,
		}
	}

	if (positionCount && isThreefoldRepetition(positionCount)) {
		return {
			isOver: true,
			reason: 'threefold repetition',
			winner: null,
		}
	}

	return { isOver: false }
}

export const hasInsufficientMaterial = (state: GameState): boolean => {
	const pieces = Array.from(state.board.entries()).map(
		([coordinates, piece]) => ({ ...piece, coordinates }),
	)

	if (
		pieces.some(
			(piece) =>
				piece.type === 'pawn' ||
				piece.type === 'rook' ||
				piece.type === 'queen',
		)
	) {
		return false
	}

	const whiteBishops = pieces.filter(
		(piece) => piece.color === 'white' && piece.type === 'bishop',
	)
	const blackBishops = pieces.filter(
		(piece) => piece.color === 'black' && piece.type === 'bishop',
	)
	const whiteKnights = pieces.filter(
		(piece) => piece.color === 'white' && piece.type === 'knight',
	)
	const blackKnights = pieces.filter(
		(piece) => piece.color === 'black' && piece.type === 'knight',
	)

	const totalMinor =
		whiteBishops.length +
		blackBishops.length +
		whiteKnights.length +
		blackKnights.length

	if (totalMinor <= 1) {
		return true
	}

	if (whiteKnights.length > 0 || blackKnights.length > 0) {
		return false
	}

	if (whiteBishops.length === 0 || blackBishops.length === 0) {
		return true
	}

	const allWhiteBishopColors = whiteBishops.map((bishop) =>
		isLightCell(bishop.coordinates),
	)
	const allBlackBishopColors = blackBishops.map((bishop) =>
		isLightCell(bishop.coordinates),
	)

	const allWhiteBishopsSameColor = allWhiteBishopColors.every(
		(color) => color === allWhiteBishopColors[0],
	)
	const allBlackBishopsSameColor = allBlackBishopColors.every(
		(color) => color === allBlackBishopColors[0],
	)

	if (!allWhiteBishopsSameColor || !allBlackBishopsSameColor) {
		return false
	}

	const bishopsOnSameColor = allWhiteBishopColors[0] === allBlackBishopColors[0]

	return bishopsOnSameColor
}

export const isThreefoldRepetition = (
	positionCount: Map<string, number>,
): boolean => {
	for (const count of positionCount.values()) {
		if (count === 3) {
			return true
		}
	}
	return false
}
