import type { Color, Coordinates } from '../../../engine/types/board'

export const calculatePromotionColor = (coordinates: Coordinates): Color => {
	return Number(coordinates[1]) === 8 ? 'white' : 'black'
}

export const calculateChessBoardSize = (
	contentRect: DOMRectReadOnly,
): number => {
	const { width, height } = contentRect
	return Math.min(width, height)
}
