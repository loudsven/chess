import type { Board, Color, Coordinates } from './board'

export type Castle = {
	whiteKingSide: boolean
	whiteQueenSide: boolean
	blackKingSide: boolean
	blackQueenSide: boolean
}
export type EnPassant = Coordinates | null
export type GameState = {
	board: Board
	enPassant: EnPassant
	currentTurn: Color
	halfMoveClock: number
	fullMoveNumber: number
	castle: Castle
}

export type Result =
	| { isOver: false }
	| {
			isOver: true
			winner: Color
			reason: 'checkmate' | 'timeout' | 'resignation'
	  }
	| {
			isOver: true
			winner: null
			reason:
				| 'stalemate'
				| 'draw agreement'
				| 'threefold repetition'
				| 'fifty move rule'
				| 'insufficient material'
	  }
