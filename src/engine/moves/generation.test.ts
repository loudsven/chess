import { describe, expect, test } from 'bun:test'

import { parseFen } from '../utils/fen'
import { generateKnightPseudoLegalMoves } from './generation'
import { TEST_FEN } from './generation-test-data'

describe('generateKnightPseudoLegalMoves', () => {
	describe('Knight in the center of the board (e4) — all 8 moves available', () => {
		test('should generate 8 moves on an empty board', () => {
			const state = parseFen(TEST_FEN.KNIGHT_CENTER_FULL)
			const moves = generateKnightPseudoLegalMoves('e4', state)

			expect(moves).toHaveLength(8)
			expect(moves).toContainEqual({ from: 'e4', to: 'c5' })
			expect(moves).toContainEqual({ from: 'e4', to: 'c3' })
			expect(moves).toContainEqual({ from: 'e4', to: 'd6' })
			expect(moves).toContainEqual({ from: 'e4', to: 'd2' })
			expect(moves).toContainEqual({ from: 'e4', to: 'f6' })
			expect(moves).toContainEqual({ from: 'e4', to: 'f2' })
			expect(moves).toContainEqual({ from: 'e4', to: 'g5' })
			expect(moves).toContainEqual({ from: 'e4', to: 'g3' })
		})
	})

	describe('Knight on the edge of the board (a1)', () => {
		test('should generate only valid moves (not going beyond the board)', () => {
			const state = parseFen(TEST_FEN.KNIGHT_A1)
			const moves = generateKnightPseudoLegalMoves('a1', state)

			// On a1, the knight can only move to b3 and c2
			expect(moves).toHaveLength(2)
			expect(moves).toContainEqual({ from: 'a1', to: 'b3' })
			expect(moves).toContainEqual({ from: 'a1', to: 'c2' })

			// Moves beyond the board should not be generated
			expect(moves).not.toContainEqual({ from: 'a1', to: 'a3' })
			expect(moves).not.toContainEqual({ from: 'a1', to: 'c0' })
		})
	})

	describe('Knight near an enemy piece', () => {
		test('should include a move to a square with an enemy piece (capture)', () => {
			const state = parseFen(TEST_FEN.KNIGHT_VS_ENEMY)
			const moves = generateKnightPseudoLegalMoves('e4', state)

			// The move to c5 should be allowed (capturing the enemy pawn)
			expect(moves).toContainEqual({ from: 'e4', to: 'c5' })
		})
	})

	describe('Knight near an ally piece', () => {
		test('should not include a move to a square with an ally piece', () => {
			const state = parseFen(TEST_FEN.KNIGHT_VS_ALLY)
			const moves = generateKnightPseudoLegalMoves('e4', state)

			// The move to c5 should not be allowed (there is an ally bishop)
			expect(moves).not.toContainEqual({ from: 'e4', to: 'c5' })

			// Other moves should still be available
			expect(moves.length).toBeLessThan(8) // less than 8, as one move is blocked
			expect(moves).toContainEqual({ from: 'e4', to: 'c3' })
		})
	})
})
