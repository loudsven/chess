import clsx from 'clsx'

import type { Coordinates, Piece } from '../../../../engine/types/board'
import type { PromotedPieceType } from '../../../../engine/types/move'
import styles from '../ChessBoard.module.css'
import ChessPiece from '../Piece/ChessPiece'
import PromotionModal from '../PromotionModal/PromotionModal'
import { calculatePromotionColor } from '../utils'

interface ChessCellProps {
	coordinates: Coordinates
	isHighlighted: boolean
	isPromotionModalShown: boolean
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
		onClick,
		onPromotionSelect,
	} = props

	const classes = clsx([styles.cell, isHighlighted && styles.highlighted])
	const handleClick = onClick
	const handleSelect = onPromotionSelect

	return (
		<div
			className={classes}
			key={coordinates}
			onClick={() => handleClick(coordinates)}
		>
			<div className={styles.coord} />
			{piece && <ChessPiece piece={piece} />}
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
