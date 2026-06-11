import type { Board, Color, Coordinates, Piece } from '../types/board'
import type { Castle, EnPassant, GameState } from '../types/game-state'
import type { Move } from '../types/move'

export const simulateMove = (move: Move, state: GameState): GameState => {
	const {
		board,
		castle,
		enPassant,
		halfMoveClock,
		fullMoveNumber,
		currentTurn,
	} = state
	const newBoard = new Map(board)
	let piece: Piece = board.get(move.from)!

	const [newHalfMoveClock, newFullMoveNumber] = updateCounters(
		piece,
		move,
		board,
		halfMoveClock,
		fullMoveNumber,
		currentTurn,
	)

	if (move.type === 'promotion' && move.promotedPieceType) {
		piece = { ...piece, type: move.promotedPieceType }
	}

	applyBasicMove(newBoard, move, piece)

	if (move.type === 'promotion') {
		handlePawnPromotion(newBoard, move)
	}

	if (move.type === 'castle') {
		handleCastle(newBoard, move.to)
	}

	if (piece.type === 'pawn' && move.to === enPassant) {
		handleEnPassant(newBoard, enPassant)
	}
	const newCastle = updateCastlingRights(piece, castle)
	const newEnPassant = calculateEnPassant(move)

	return {
		board: newBoard,
		currentTurn: toggleCurrentTurn(currentTurn),
		enPassant: newEnPassant,
		castle: newCastle,
		halfMoveClock: newHalfMoveClock,
		fullMoveNumber: newFullMoveNumber,
	}
}

const handlePawnPromotion = (board: Board, move: Move) => {
	const piece: Piece = board.get(move.to)!
	if (move.type === 'promotion' && move.promotedPieceType) {
		piece.type = move.promotedPieceType
	}
}

const handleEnPassant = (board: Board, enPassant: EnPassant) => {
	const [file, rank] = enPassant!.split('')!

	if (rank === '3') {
		const coord = (file + '4') as Coordinates
		board.delete(coord)
	} else if (rank === '6') {
		const coord = (file + '5') as Coordinates
		board.delete(coord)
	}
}

const updateCounters = (
	piece: Piece,
	move: Move,
	board: Board,
	halfMoveClock: number,
	fullMoveNumber: number,
	currentTurn: Color,
): [number, number] => {
	let newHalfMoveClock = halfMoveClock
	let newFullMoveNumber = fullMoveNumber

	if (piece.type === 'pawn' || move.type === 'castle' || board.has(move.to)) {
		newHalfMoveClock = 0
	} else {
		newHalfMoveClock++
	}

	if (currentTurn === 'black') {
		newFullMoveNumber++
	}

	return [newHalfMoveClock, newFullMoveNumber]
}

const applyBasicMove = (
	board: Map<Coordinates, Piece>,
	move: Move,
	piece: Piece,
) => {
	board.set(move.to, piece)
	board.delete(move.from)
}

const handleCastle = (board: Map<Coordinates, Piece>, to: Coordinates) => {
	const castleMoves: Partial<Record<Coordinates, [Coordinates, Coordinates]>> =
		{
			g1: ['h1', 'f1'],
			c1: ['a1', 'd1'],
			g8: ['h8', 'f8'],
			c8: ['a8', 'd8'],
		}

	const [rookFrom, rookTo] = castleMoves[to] || []
	if (rookFrom && rookTo) {
		const rook = board.get(rookFrom)!
		board.set(rookTo, rook)
		board.delete(rookFrom)
	}
}

const updateCastlingRights = (piece: Piece, castle: Castle): Castle => {
	if (piece.type !== 'king') return castle

	if (piece.color === 'white') {
		return { ...castle, whiteKingSide: false, whiteQueenSide: false }
	} else {
		return { ...castle, blackKingSide: false, blackQueenSide: false }
	}
}

const calculateEnPassant = (move: Move): Coordinates | null => {
	if (move.type !== 'double-step-pawn') return null

	const file = move.from[0]
	const rank = (Number(move.from[1]) + Number(move.to[1])) / 2

	return (file + rank) as Coordinates
}

const toggleCurrentTurn = (turn: Color): Color => {
	return turn === 'white' ? 'black' : 'white'
}
