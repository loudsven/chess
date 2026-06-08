import { describe, expect, test } from 'bun:test'

import { parseFen } from '../utils/fen'
import {
	generateKnightPseudoLegalMoves,
	generateLongPiecePseudoLegalMoves,
	generatePawnPseudoLegalMoves,
} from './generation'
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

describe('generateLongPiecePseudoLegalMoves', () => {
	describe('Rook moves', () => {
		test('should generate correct rook moves in the center (d4) on empty board', () => {
			const state = parseFen(TEST_FEN.ROOK_CENTER_EMPTY)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			expect(moves).toHaveLength(14) // 3 up + 3 down + 3 left + 3 right + 2 edge = 14
			// Check some key moves
			expect(moves).toContainEqual({ from: 'd4', to: 'd8' })
			expect(moves).toContainEqual({ from: 'd4', to: 'd1' })
			expect(moves).toContainEqual({ from: 'd4', to: 'a4' })
			expect(moves).toContainEqual({ from: 'd4', to: 'h4' })
		})

		test('should stop at ally piece (rook on d4, ally pawn on d6)', () => {
			const state = parseFen(TEST_FEN.ROOK_WITH_ALLY_ABOVE)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			// Should not include d6 or beyond
			expect(moves).not.toContainEqual({ from: 'd4', to: 'd6' })
			expect(moves).toContainEqual({ from: 'd4', to: 'd5' })
			expect(
				moves.filter(
					(move) => move.to.startsWith('d') && parseInt(move.to[1]) > 4,
				).length,
			).toBe(1) // Only d5
		})

		test('should include capture of enemy piece (rook on d4, enemy pawn on d6)', () => {
			const state = parseFen(TEST_FEN.ROOK_WITH_ENEMY_ABOVE)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			expect(moves).toContainEqual({ from: 'd4', to: 'd6' }) // Capture
			expect(
				moves.filter(
					(move) => move.to.startsWith('d') && parseInt(move.to[1]) > 6,
				).length,
			).toBe(0) // No moves beyond capture
		})
	})

	describe('Bishop moves', () => {
		test('should generate correct bishop moves in the center (d4) on empty board', () => {
			const state = parseFen(TEST_FEN.BISHOP_CENTER_EMPTY)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			expect(moves).toHaveLength(13) // Diagonals: 3+3+4+3 = 13
			// Check key diagonal moves
			expect(moves).toContainEqual({ from: 'd4', to: 'a1' })
			expect(moves).toContainEqual({ from: 'd4', to: 'g7' })
			expect(moves).toContainEqual({ from: 'd4', to: 'a7' })
			expect(moves).toContainEqual({ from: 'd4', to: 'g1' })
		})

		test('should stop at ally piece (bishop on d4, ally pawn on f6)', () => {
			const state = parseFen(TEST_FEN.BISHOP_WITH_ALLY_DIAGONAL)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			// Should stop before f6
			expect(moves).not.toContainEqual({ from: 'd4', to: 'f6' })
			expect(moves).toContainEqual({ from: 'd4', to: 'e5' })
			expect(
				moves.filter(
					(move) => move.to === 'e5' || move.to === 'f6' || move.to === 'g7',
				).length,
			).toBe(1) // Only e5, no f6 or g7
		})

		test('should include capture of enemy piece (bishop on d4, enemy pawn on f6)', () => {
			const state = parseFen(TEST_FEN.BISHOP_WITH_ENEMY_DIAGONAL)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			expect(moves).toContainEqual({ from: 'd4', to: 'f6' }) // Capture
			expect(
				moves.filter((move) => ['g7', 'h8'].includes(move.to)).length,
			).toBe(0) // No moves beyond capture
		})
	})

	describe('Queen moves (default case - combines rook and bishop shifts)', () => {
		test('should generate queen moves in the center (d4) — all directions', () => {
			const state = parseFen(TEST_FEN.QUEEN_CENTER)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			expect(moves).toHaveLength(27) // 14 (rook) + 13 (bishop) = 27
			// Verify both rook and bishop patterns
			expect(moves).toContainEqual({ from: 'd4', to: 'd8' }) // Rook vertical
			expect(moves).toContainEqual({ from: 'd4', to: 'a4' }) // Rook horizontal
			expect(moves).toContainEqual({ from: 'd4', to: 'a1' }) // Bishop diagonal
			expect(moves).toContainEqual({ from: 'd4', to: 'g7' }) // Bishop diagonal
		})

		test('should handle queen blocked by ally pieces correctly', () => {
			const state = parseFen(TEST_FEN.QUEEN_WITH_ALLY_BLOCKERS)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			// Diagonal moves should stop at c5
			expect(moves).toContainEqual({ from: 'd4', to: 'c5' })
			expect(moves).not.toContainEqual({ from: 'd4', to: 'b6' })

			// Vertical moves should stop at d3
			expect(moves).toContainEqual({ from: 'd4', to: 'd3' })
			expect(moves).not.toContainEqual({ from: 'd4', to: 'd2' })

			// Vertical moves should stop at f4
			expect(moves).toContainEqual({ from: 'd4', to: 'f4' })
			expect(moves).not.toContainEqual({ from: 'd4', to: 'g4' })
		})

		test('should handle queen blocked by enemy pieces correctly', () => {
			const state = parseFen(TEST_FEN.QUEEN_WITH_ENEMY_BLOCKERS)
			const moves = generateLongPiecePseudoLegalMoves('d4', state)

			// Vertical moves should stop at d6
			expect(moves).toContainEqual({ from: 'd4', to: 'd6' })
			expect(moves).not.toContainEqual({ from: 'd4', to: 'd7' })

			// Diagonal moves should stop at g7
			expect(moves).toContainEqual({ from: 'd4', to: 'g7' })
			expect(moves).not.toContainEqual({ from: 'd4', to: 'h8' })
		})
	})
})

describe('generatePawnPseudoLegalMoves', () => {
	test('should generate single forward move on empty board', () => {
		const state = parseFen(TEST_FEN.PAWN_CENTER_EMPTY)
		const moves = generatePawnPseudoLegalMoves('e4', state)

		expect(moves).toHaveLength(1)
		expect(moves[0]).toEqual({ from: 'e4', to: 'e5' })
	})

	test('should generate single forward move on initial board', () => {
		const state = parseFen(TEST_FEN.INITIAL_BOARD)
		const moves = generatePawnPseudoLegalMoves('e2', state)

		expect(moves).toContainEqual({ from: 'e2', to: 'e3' })
	})

	test('should generate double-step-pawn move from starting position', () => {
		const state = parseFen(TEST_FEN.PAWN_START_WHITE)
		const moves = generatePawnPseudoLegalMoves('e2', state)

		const doubleMove = moves.find((move) => move.type === 'double-step-pawn')
		expect(doubleMove).toEqual({
			from: 'e2',
			to: 'e4',
			type: 'double-step-pawn',
		})
	})

	test('should generate promotion move when reaching last rank', () => {
		const state = parseFen(TEST_FEN.PAWN_PROMOTION_WHITE)
		const moves = generatePawnPseudoLegalMoves('e7', state)

		const promotionMove = moves.find((move) => move.type === 'promotion')
		expect(promotionMove).toEqual({ from: 'e7', to: 'e8', type: 'promotion' })
	})

	test('should generate capture move with promotion when reaching last rank via capture', () => {
		const state = parseFen(TEST_FEN.PAWN_CAPTURE_PROMOTION_WHITE)
		const moves = generatePawnPseudoLegalMoves('b7', state)

		const promotionCapture = moves.find(
			(move) => move.to === 'a8' && move.type === 'promotion',
		)
		expect(promotionCapture).toEqual({
			from: 'b7',
			to: 'a8',
			type: 'promotion',
		})
	})

	test('should generate en passant move when en passant square is set', () => {
		const state = parseFen(TEST_FEN.PAWN_EN_PASSANT_POSSIBLE)
		const moves = generatePawnPseudoLegalMoves('c5', state)

		const enPassantMove = moves.find((move) => move.to === 'd6')
		expect(enPassantMove).toEqual({ from: 'c5', to: 'd6' })
	})

	test('should not generate moves when pawn is blocked by ally', () => {
		const state = parseFen(TEST_FEN.PAWN_BLOCKED_ALLY)
		const moves = generatePawnPseudoLegalMoves('e4', state)

		expect(moves).toHaveLength(0)
	})

	test('should generate capture moves when enemy piece is on diagonal', () => {
		const state = parseFen(TEST_FEN.PAWN_CAPTURE_DIAGONAL)
		const moves = generatePawnPseudoLegalMoves('e5', state)

		expect(moves).toHaveLength(2) // forward + capture
		expect(moves).toContainEqual({ from: 'e5', to: 'e6' })
		expect(moves).toContainEqual({ from: 'e5', to: 'd6' })
	})

	test('should work correctly for black pawns', () => {
		const state = parseFen(TEST_FEN.PAWN_START_BLACK)
		const moves = generatePawnPseudoLegalMoves('e7', state)

		const doubleMove = moves.find((move) => move.type === 'double-step-pawn')
		expect(doubleMove).toEqual({
			from: 'e7',
			to: 'e5',
			type: 'double-step-pawn',
		})
	})
})
