import type { Board, Color } from './board'
import type { GameStatus } from './game-state'

export type Snapshot = {
	board: Board
	turn: Color
	status: GameStatus
}
