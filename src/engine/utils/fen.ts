import { nanoid } from 'nanoid'

import { FILES, RANKS } from '../constants/board'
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

export const parseBoardFen = (boardFen: string): Board => {
	const board: Board = new Map()
	const rows = boardFen.split('/')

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

export const getPartialFen = (state: GameState): string => {
	const piecePlacement = getPiecePlacement(state.board)

	const activeColor = state.currentTurn === 'white' ? 'w' : 'b'

	const castlingRights = getCastlingRights(state)

	const enPassant = state.enPassant || '-'

	return `${piecePlacement} ${activeColor} ${castlingRights} ${enPassant}`
}

const getPiecePlacement = (board: Board): string => {
	let fen = ''

	for (let rankIndex = RANKS.length - 1; rankIndex >= 0; rankIndex--) {
		const rankNum = RANKS[rankIndex]
		let emptyCount = 0

		for (const file of FILES) {
			const coordinates: Coordinates = `${file}${rankNum}`
			const piece = board.get(coordinates)

			if (piece) {
				const fenSymbol = findFenSymbolForPiece(piece)

				if (emptyCount > 0) {
					fen += emptyCount.toString()
					emptyCount = 0
				}
				fen += fenSymbol
			} else {
				emptyCount++
			}
		}

		if (emptyCount > 0) {
			fen += emptyCount.toString()
		}

		if (rankIndex > 0) {
			fen += '/'
		}
	}

	return fen
}

export const getCastlingRights = (state: GameState): string => {
	const { castle } = state
	const rights: string[] = []

	if (castle.whiteKingSide) rights.push('K')
	if (castle.whiteQueenSide) rights.push('Q')
	if (castle.blackKingSide) rights.push('k')
	if (castle.blackQueenSide) rights.push('q')

	return rights.length > 0 ? rights.join('') : '-'
}

const findFenSymbolForPiece = (piece: Piece): string => {
	for (const [symbol, pieceData] of Object.entries(pieceMap)) {
		if (pieceData.color === piece.color && pieceData.type === piece.type) {
			return symbol
		}
	}
	throw new Error('No FEN symbol found for the given piece')
}
