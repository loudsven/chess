import { describe, expect, test } from 'bun:test'

import { parseFen } from '../utils/fen'
import {
	generateAllValidMovesForColor,
	generateValidMoves,
	isKingInCheck,
} from './moves'
import { TEST_FEN, VALID_MOVES_FEN } from './moves-test-data'

describe('isKingInCheck', () => {
	test('should return true when white king is in check by black rook', () => {
		const state = parseFen(TEST_FEN.WHITE_KING_IN_CHECK_ROOK)
		const result = isKingInCheck(state, 'white')
		expect(result).toBe(true)
	})

	test('should return true when black king is in check by white bishop', () => {
		const state = parseFen(TEST_FEN.BLACK_KING_IN_CHECK_BISHOP)
		const result = isKingInCheck(state, 'black')
		expect(result).toBe(true)
	})

	test('should return true when king is in check by knight', () => {
		const state = parseFen(TEST_FEN.KING_IN_CHECK_KNIGHT)
		const result = isKingInCheck(state, 'white')
		expect(result).toBe(true)
	})

	test('should return false when king is not directly attacked', () => {
		const state = parseFen(TEST_FEN.KING_NOT_ATTACKED)
		const result = isKingInCheck(state, 'white')
		expect(result).toBe(false)
	})

	test('should detect check from pawn attack', () => {
		const state = parseFen(TEST_FEN.KING_IN_CHECK_PAWN)
		const result = isKingInCheck(state, 'white')
		expect(result).toBe(true)
	})

	test('should return false when king is blocked by own pieces', () => {
		const state = parseFen(TEST_FEN.BLOCKED_BY_OWN_PIECES)
		const result = isKingInCheck(state, 'white')
		expect(result).toBe(false)
	})

	test('should correctly handle edge cases (king in corner)', () => {
		const fen = 'k7/2N5/8/8/8/8/8/8 w - - 0 1'
		const state = parseFen(fen)
		const result = isKingInCheck(state, 'black')
		expect(result).toBe(true)
	})

	test('should not detect check when attacking piece is blocked', () => {
		const state = parseFen(TEST_FEN.BLOCKED_BY_ENEMY_PIECES)
		const result = isKingInCheck(state, 'white')
		expect(result).toBe(false)
	})
})

describe('generateValidMoves', () => {
	test('should generate moves to block check', () => {
		const state = parseFen(VALID_MOVES_FEN.CHECK_SHOULD_BE_BLOCKED)
		const validMoves = generateAllValidMovesForColor(state, 'white')

		expect(validMoves).toHaveLength(5)
		expect(validMoves).toContainEqual({ from: 'd1', to: 'e2' })
		expect(validMoves).toContainEqual({ from: 'f1', to: 'e2' })
		expect(validMoves).toContainEqual({ from: 'g1', to: 'e2' })
		expect(validMoves).toContainEqual({ from: 'c4', to: 'e3' })
		expect(validMoves).toContainEqual({ from: 'c4', to: 'e5' })
	})

	test('should keep blocking or take attacker', () => {
		const state = parseFen(VALID_MOVES_FEN.KEEP_BLOCK_OR_TAKE_ATTACKER)
		const validMoves = generateValidMoves('e2', state)

		expect(validMoves).toHaveLength(4)
		expect(validMoves).toContainEqual({ from: 'e2', to: 'e3' })
		expect(validMoves).toContainEqual({ from: 'e2', to: 'e4' })
		expect(validMoves).toContainEqual({ from: 'e2', to: 'e5' })
		expect(validMoves).toContainEqual({ from: 'e2', to: 'e6' })
	})

	test('should take attacker', () => {
		const state = parseFen(VALID_MOVES_FEN.TAKE_ATTACKER)
		const validMoves = generateValidMoves('b3', state)

		expect(validMoves).toHaveLength(1)
		expect(validMoves).toContainEqual({ from: 'b3', to: 'e6' })
	})

	test('should have zero moves for pinned pawn', () => {
		const state = parseFen(VALID_MOVES_FEN.PINNED_PAWN)
		const validMoves = generateValidMoves('d2', state)

		expect(validMoves).toHaveLength(0)
	})

	test('should prevent castling if king is under attack', () => {
		const state = parseFen(VALID_MOVES_FEN.CASTLE_UNDER_CHECK)
		const validMoves = generateValidMoves('e1', state)

		expect(validMoves).toHaveLength(1)
		expect(validMoves).toContainEqual({ from: 'e1', to: 'f1' })
	})

	test('should be able to castle', () => {
		const state = parseFen(VALID_MOVES_FEN.CAN_CASTLE)
		const validMoves = generateValidMoves('e1', state)

		expect(validMoves).toContainEqual({ from: 'e1', to: 'g1', type: 'castle' })
	})

	test('should be able to queen side castle', () => {
		const state = parseFen(VALID_MOVES_FEN.QUEEN_CASTLE)
		const validMoves = generateValidMoves('e1', state)

		expect(validMoves).toContainEqual({ from: 'e1', to: 'c1', type: 'castle' })
	})
})
