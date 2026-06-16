import { describe, expect, test } from 'bun:test'

import type { Board } from '../types/board'
import { parseBoardFen } from './fen'

describe('parseBoardFen', () => {
	test('should parse initial position correctly', () => {
		const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'
		const board: Board = parseBoardFen(fen)

		expect(board.get('a8')).toMatchObject({ color: 'black', type: 'rook' })
		expect(board.get('e8')).toMatchObject({ color: 'black', type: 'king' })
		expect(board.get('h8')).toMatchObject({ color: 'black', type: 'rook' })

		expect(board.get('a1')).toMatchObject({ color: 'white', type: 'rook' })
		expect(board.get('e1')).toMatchObject({ color: 'white', type: 'king' })
		expect(board.get('h1')).toMatchObject({ color: 'white', type: 'rook' })

		expect(board.get('a2')).toMatchObject({ color: 'white', type: 'pawn' })
		expect(board.get('a7')).toMatchObject({ color: 'black', type: 'pawn' })
	})

	test('should handle empty squares represented by digits', () => {
		const fen = '4k3/8/8/8/8/8/8/4K3'
		const board: Board = parseBoardFen(fen)

		expect(board.get('e8')).toMatchObject({ color: 'black', type: 'king' })
		expect(board.get('e1')).toMatchObject({ color: 'white', type: 'king' })

		expect(board.has('a8')).toBe(false)
		expect(board.has('h8')).toBe(false)
	})

	test('should correctly parse mixed positions with multiple empty squares', () => {
		const fen = 'r3k2r/8/8/8/8/8/8/R3K2R'
		const board: Board = parseBoardFen(fen)

		expect(board.get('a8')).toMatchObject({ color: 'black', type: 'rook' })
		expect(board.get('e8')).toMatchObject({ color: 'black', type: 'king' })
		expect(board.get('h8')).toMatchObject({ color: 'black', type: 'rook' })

		expect(board.get('a1')).toMatchObject({ color: 'white', type: 'rook' })
		expect(board.get('e1')).toMatchObject({ color: 'white', type: 'king' })
		expect(board.get('h1')).toMatchObject({ color: 'white', type: 'rook' })
	})
})
