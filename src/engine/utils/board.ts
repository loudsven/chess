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
export const isOnStartRank = (from: Coordinates, color: Color): boolean => {
	const rank = parseInt(from[1], 10)
	return color === 'white' ? rank === 2 : rank === 7
}

export const isOnPromotionRank = (to: Coordinates, color: Color): boolean => {
	const rank = parseInt(to[1], 10)
	return color === 'white' ? rank === 8 : rank === 1
}

export const isLightCell = (coordinates: Coordinates) => {
	const file = coordinates.charCodeAt(0) - 97
	const rank = Number(coordinates[1]) - 1
	return (file + rank) % 2 === 0
}
