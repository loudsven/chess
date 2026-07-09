import { INITIAL_FEN } from './constants/fen'
import { simulateMove } from './moves/simulation'
import { calculateGameStatus } from './rules/game-status'
import { generateValidMoves } from './rules/moves'
import type { Coordinates } from './types/board'
import type { GameState } from './types/game-state'
import type { Move } from './types/move'
import type { Snapshot } from './types/public'
import { getPartialFen, parseFen } from './utils/fen'

export class Chess {
	private _state: GameState
	private _listeners: Set<() => void>
	private _positionCount: Map<string, number>
	private _snapshotCache: Snapshot | null = null

	constructor() {
		this._state = parseFen(INITIAL_FEN)
		this._positionCount = new Map([[getPartialFen(this._state), 1]])
		this._listeners = new Set()
	}

	reset = (): void => {
		this._state = parseFen(INITIAL_FEN)

		this._positionCount.clear()
		this._positionCount.set(getPartialFen(this._state), 1)

		this._snapshotCache = null

		this._listeners.forEach((cb) => cb())
	}

	move = (move: Move): void => {
		this._state = simulateMove(move, this._state)
		const partialFen = getPartialFen(this._state)

		const current = this._positionCount.get(partialFen) ?? 0
		this._positionCount.set(partialFen, current + 1)

		this._snapshotCache = null

		this._listeners.forEach((cb) => cb())
	}

	moves = (coordinates: Coordinates) => {
		return generateValidMoves(coordinates, this._state)
	}

	subscribe = (callback: () => void): (() => void) => {
		this._listeners.add(callback)
		return () => this._listeners.delete(callback)
	}

	getSnapshot = (): Snapshot => {
		if (this._snapshotCache !== null) {
			return this._snapshotCache
		}

		const snapshot = {
			board: this._state.board,
			turn: this._state.currentTurn,
			status: calculateGameStatus(this._state, this._positionCount),
		}

		this._snapshotCache = snapshot
		return snapshot
	}
}
