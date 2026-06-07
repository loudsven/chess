import { generatePseudoLegalMoves } from '../moves/generation'
import { simulateMove } from '../moves/simulation'
import type { Color, Coordinates, Rank } from '../types/board'
import type { GameState } from '../types/game-state'
import type { Move } from '../types/move'
import { getOppositeColor } from '../utils/board'
import { getAllPiecesCoordinatesByColor } from '../utils/game'

export const isKingInCheck = (state: GameState, color: Color) => {
	const { board } = state
	const findKingCoordinates = () => {
		for (const [coordinates, piece] of board) {
			if (piece.type === 'king' && piece.color === color) {
				return coordinates
			}
		}
	}

	const kingCoordinates = findKingCoordinates()!

	return isCellAttackedByColor(kingCoordinates, state, getOppositeColor(color))
}

const getAllPseudoMovesForColor = (state: GameState, color: Color): Move[] => {
	const moves: Move[] = []

	for (const [coordinates, piece] of state.board) {
		if (piece.color === color) {
			moves.push(...generatePseudoLegalMoves(coordinates, state))
		}
	}

	return moves
}

const isCellAttackedByColor = (
	cell: Coordinates,
	state: GameState,
	color: Color,
) => {
	const allColorPseudoMoves = getAllPseudoMovesForColor(state, color)
	return allColorPseudoMoves.some((move) => move.to === cell)
}

export const generateCastleMoves = (state: GameState, color: Color): Move[] => {
	const castleMoves: Move[] = []
	const { board, castle } = state
	const rank: Rank = color === 'white' ? 1 : 8
	const kingSide =
		color === 'white' ? castle.whiteKingSide : castle.blackKingSide
	const queenSide =
		color === 'black' ? castle.whiteQueenSide : castle.blackQueenSide

	let isCheck: boolean
	if (kingSide || queenSide) {
		isCheck = isKingInCheck(state, color)
	} else {
		return []
	}

	if (isCheck) {
		return []
	}

	const generateMoves = (toBeEmpty: Coordinates[], toBeSafe: Coordinates[]) => {
		if (toBeEmpty.some((coordinates) => board.has(coordinates))) {
			return []
		}
		if (
			toBeSafe.some((coordinates) =>
				isCellAttackedByColor(coordinates, state, getOppositeColor(color)),
			)
		) {
			return []
		}
		const to: Coordinates = toBeSafe.find(
			(coordinates) => coordinates[0] === 'c' || coordinates[0] === 'g',
		)!
		const move: Move = {
			from: ('e' + to[1]) as Coordinates,
			to,
			type: 'castle',
		}
		return [move]
	}

	if (kingSide) {
		const coordinatesToBeEmpty: Coordinates[] = [
			('f' + rank) as Coordinates,
			('g' + rank) as Coordinates,
		]
		const coordinatesToBeSafe: Coordinates[] = coordinatesToBeEmpty
		castleMoves.push(
			...generateMoves(coordinatesToBeEmpty, coordinatesToBeSafe),
		)
	}
	if (queenSide) {
		const coordinatesToBeEmpty: Coordinates[] = [
			('b' + rank) as Coordinates,
			('c' + rank) as Coordinates,
			('d' + rank) as Coordinates,
		]
		const coordinatesToBeSafe: Coordinates[] = [
			('c' + rank) as Coordinates,
			('d' + rank) as Coordinates,
		]
		castleMoves.push(
			...generateMoves(coordinatesToBeEmpty, coordinatesToBeSafe),
		)
	}

	return castleMoves
}

export const generateValidMoves = (
	from: Coordinates,
	state: GameState,
): Move[] => {
	const pseudoMoves = generatePseudoLegalMoves(from, state)
	const piece = state.board.get(from)!
	const validMoves: Move[] = pseudoMoves.filter((move) => {
		const tempState = simulateMove(move, state)
		return !isKingInCheck(tempState, piece.color)
	})

	if (piece.type === 'king') {
		validMoves.push(...generateCastleMoves(state, piece.color))
	}

	return validMoves
}

export const generateAllValidMovesForColor = (
	state: GameState,
	color: Color,
) => {
	const allPiecesCoordinatesByColor = getAllPiecesCoordinatesByColor(
		state,
		color,
	)
	const validMoves: Move[] = []
	allPiecesCoordinatesByColor.forEach((coordinates) => {
		validMoves.push(...generateValidMoves(coordinates, state))
	})
	return validMoves
}
