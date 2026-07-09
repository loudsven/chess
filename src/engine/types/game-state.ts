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

export type WinReason = 'checkmate' | 'timeout' | 'resignation'

export type DrawReason =
	| 'stalemate'
	| 'draw-agreement'
	| 'threefold-repetition'
	| 'fifty-move-rule'
	| 'insufficient-material'

export type GameStatus =
	| { isOver: false }
	| {
			isOver: true
			winner: Color
			reason: WinReason
	  }
	| {
			isOver: true
			winner: null
			reason: DrawReason
	  }
