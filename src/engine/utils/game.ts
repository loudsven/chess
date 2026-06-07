import type { Color, Coordinates } from '../types/board'
import type { GameState } from '../types/game-state'

export const getAllPiecesCoordinatesByColor = (
	state: GameState,
	color: Color,
): Coordinates[] => {
	const coordinates: Coordinates[] = []
	for (const [candidate, piece] of state.board) {
		if (piece.color === color) {
			coordinates.push(candidate)
		}
	}
	return coordinates
}
