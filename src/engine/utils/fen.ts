import { nanoid } from 'nanoid'

import type {
	Board,
	Color,
	Coordinates,
	File,
	Piece,
	Rank,
} from '../types/board'
import type { Castle, EnPassant, GameState } from '../types/game-state'

export const parseFen = (fen: string): GameState => {
	const [
		boardFen,
		currentTurnFen,
		castleFen,
		enPassantFen,
		halfMovesFen,
		fullMovesFen,
	] = fen.split(' ')

	return {
		board: parseBoardFen(boardFen),
		currentTurn: parseCurrentTurnFen(currentTurnFen),
		castle: parseCastleFen(castleFen),
		enPassant: parseEnPassantFen(enPassantFen),
		fullMoveNumber: Number(fullMovesFen),
		halfMoveClock: Number(halfMovesFen),
	}
}
export const parseBoardFen = (boardFen: string): Board => {
	const board: Board = new Map()
	const rows = boardFen.split('/')

	const pieceMap: Record<string, Omit<Piece, 'id'>> = {
		r: { color: 'black', type: 'rook' },
		n: { color: 'black', type: 'knight' },
		b: { color: 'black', type: 'bishop' },
		q: { color: 'black', type: 'queen' },
		k: { color: 'black', type: 'king' },
		p: { color: 'black', type: 'pawn' },
		R: { color: 'white', type: 'rook' },
		N: { color: 'white', type: 'knight' },
		B: { color: 'white', type: 'bishop' },
		Q: { color: 'white', type: 'queen' },
		K: { color: 'white', type: 'king' },
		P: { color: 'white', type: 'pawn' },
	}

	const isDigit = (char: string): boolean => /^\d$/.test(char)

	rows.forEach((row, rowIndex) => {
		let fileIndex = 0

		for (const char of row) {
			if (isDigit(char)) {
				fileIndex += parseInt(char, 10)
			} else {
				const file = String.fromCharCode(97 + fileIndex) as File
				const rank = (8 - rowIndex) as Rank
				const coordinates: Coordinates = `${file}${rank}`

				const piece: Piece = { ...pieceMap[char], id: nanoid() }

				board.set(coordinates, piece)

				fileIndex++
			}
		}
	})

	return board
}
const parseCurrentTurnFen = (currentTurnFen: string): Color => {
	return currentTurnFen === 'w' ? 'white' : 'black'
}
const parseCastleFen = (castleFen: string): Castle => ({
	whiteKingSide: castleFen.includes('K'),
	whiteQueenSide: castleFen.includes('Q'),
	blackKingSide: castleFen.includes('k'),
	blackQueenSide: castleFen.includes('q'),
})
const parseEnPassantFen = (enPassantFen: string): EnPassant => {
	return enPassantFen === '-' ? null : (enPassantFen as Coordinates)
}
