import { useDroppable } from '@dnd-kit/react'
import clsx from 'clsx'

import type { Color, Coordinates, Piece } from '../../../../engine/types/board'
import type { PromotedPieceType } from '../../../../engine/types/move'
import styles from '../ChessBoard.module.css'
import DraggableChessPiece from '../Piece/DraggableChessPiece'
import PromotionModal from '../PromotionModal/PromotionModal'
import { calculatePromotionColor } from '../utils'

interface ChessCellProps {
	coordinates: Coordinates
	isHighlighted: boolean
	isPromotionModalShown: boolean
	currentTurn: Color
	piece?: Piece
	onClick: (coordinates: Coordinates) => void
	onPromotionSelect: (type: PromotedPieceType) => void
}

const ChessCell = (props: ChessCellProps) => {
	const {
		coordinates,
		piece,
		isHighlighted,
		isPromotionModalShown,
		currentTurn,
		onClick,
		onPromotionSelect,
	} = props

	const classes = clsx([styles.cell, isHighlighted && styles.highlighted])
	const handleClick = onClick
	const handleSelect = onPromotionSelect
	const { ref } = useDroppable({ id: coordinates, data: { coordinates } })

	return (
		<div
			className={classes}
			data-cell={coordinates}
			key={coordinates}
			ref={ref}
			onClick={() => handleClick(coordinates)}
		>
			<div className={styles.coord}>{coordinates}</div>
			{piece && (
				<DraggableChessPiece
					from={coordinates}
					isDisabled={currentTurn !== piece.color}
					key={piece.id}
					piece={piece}
				/>
			)}
			{isPromotionModalShown && (
				<PromotionModal
					color={calculatePromotionColor(coordinates)}
					onSelect={handleSelect}
				/>
			)}
		</div>
	)
}

export default ChessCell
