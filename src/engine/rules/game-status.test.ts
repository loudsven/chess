import { describe, expect, it } from 'bun:test'

import { parseFen } from '../utils/fen'
import { hasInsufficientMaterial } from './game-status'
import { TEST_FEN, TEST_FEN_FALSE } from './game-status-test-data'

describe('hasInsufficientMaterial', () => {
	it('should return true when only kings are left on the board', () => {
		const state = parseFen(TEST_FEN.KINGS_ONLY)

		const result = hasInsufficientMaterial(state)

		expect(result).toBeTrue()
	})

	it('should return true when king vs king and knight', () => {
		const state = parseFen(TEST_FEN.KING_VS_KING_KNIGHT)
		const result = hasInsufficientMaterial(state)
		expect(result).toBeTrue()
	})

	it('should return true when king vs king and bishop', () => {
		const state = parseFen(TEST_FEN.KING_VS_KING_BISHOP)
		const result = hasInsufficientMaterial(state)
		expect(result).toBeTrue()
	})

	it('should return true for king and bishops vs king and bishops (same color bishops)', () => {
		const state = parseFen(TEST_FEN.SAME_COLOR_BISHOPS)
		const result = hasInsufficientMaterial(state)
		expect(result).toBeTrue()
	})

	it('should return false when king and rook can checkmate', () => {
		const state = parseFen(TEST_FEN_FALSE.KING_ROOK)
		const result = hasInsufficientMaterial(state)
		expect(result).toBeFalse()
	})
})
