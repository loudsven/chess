import { describe, expect, test } from 'bun:test'

import { INITIAL_FEN } from '../constants/fen'
import type { Piece } from '../types/board'
import type { Move } from '../types/move'
import { parseFen } from '../utils/fen'
import { simulateMove } from './simulation'
import {
	capturePieceFen as capturePieceFen,
	resetHalfMoveClockFen,
	TEST_FEN,
	whiteKingSideCastleFen,
} from './simulation-test-data'

describe('simulateMove', () => {
	test('should move a piece from one square to another', () => {
		const state = parseFen(INITIAL_FEN)
		const piece: Piece = { type: 'pawn', color: 'white' }
		const move: Move = {
			from: 'e2',
			to: 'e4',
			type: 'double-step-pawn',
		}

		const newState = simulateMove(move, state)

		expect(newState.board.get('e4')).toEqual(piece)
		expect(newState.board.has('e2')).toBe(false)
		expect(newState.enPassant).toBe('e3')
		expect(newState.currentTurn).toBe('black')
	})

	test('should handle capture of opponent piece', () => {
		const state = parseFen(capturePieceFen)
		const piece: Piece = { type: 'knight', color: 'white' }
		const move: Move = { from: 'f3', to: 'e5' }
		const newState = simulateMove(move, state)

		expect(newState.board.get('e5')).toEqual(piece)
		expect(newState.board.has('f3')).toBeFalse()
		expect(newState.halfMoveClock).toBe(0)
	})

	test.each([
		['when king castles', { from: 'e1', to: 'g1', type: 'castle' } as Move],
		['when king moves', { from: 'e1', to: 'e2' } as Move],
	])('should update castling rights %s', (_, move: Move) => {
		const state = parseFen(whiteKingSideCastleFen)

		const newState = simulateMove(move, state)

		expect(newState.castle.whiteKingSide).toBeFalse()
		expect(newState.castle.whiteQueenSide).toBeFalse()
	})

	test('should increment full move number after black move', () => {
		const state = parseFen(INITIAL_FEN)
		const whiteMove: Move = { from: 'e2', to: 'e3' }
		const middleState = simulateMove(whiteMove, state)
		const blackMove: Move = { from: 'e7', to: 'e6' }
		const finalState = simulateMove(blackMove, middleState)

		expect(middleState.fullMoveNumber).toBe(1)
		expect(finalState.fullMoveNumber).toBe(2)
	})

	test.each([
		['capture', { from: 'b1', to: 'c3' } as Move],
		['castle', { from: 'e1', to: 'g1', type: 'castle' } as Move],
		['pawn move', { from: 'a2', to: 'a3' } as Move],
	])('should reset half move clock on %s', (_, move: Move) => {
		const state = parseFen(resetHalfMoveClockFen)
		const newState = simulateMove(move, state)
		expect(newState.halfMoveClock).toBe(0)
	})

	test('should increment half move clock for non-capturing, non-pawn, non-castling moves', () => {
		const state = parseFen(resetHalfMoveClockFen)
		const move: Move = { from: 'b1', to: 'a3' }
		const newState = simulateMove(move, state)

		expect(newState.halfMoveClock).toBe(6)
	})

	test.only('should handle capture en passant', () => {
		const state = parseFen(TEST_FEN.EN_PASSANT)
		const move: Move = { from: 'd5', to: 'e6' }
		const newState = simulateMove(move, state)

		expect(newState.board.has('e5')).toBeFalse()
	})
})
