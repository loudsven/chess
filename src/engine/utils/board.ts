import type { Board, Color, Coordinates } from '../types/board'

export const isOccupiedByColor = (
	coordinates: Coordinates,
	board: Board,
	color: Color,
) => {
	const piece = board.get(coordinates)
	return !!piece && piece.color === color
}

export const getOppositeColor = (color: Color) =>
	color === 'white' ? 'black' : 'white'
