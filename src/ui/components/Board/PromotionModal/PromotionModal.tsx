import clsx from 'clsx'

import { PROMOTED_PIECE_TYPES } from '../../../../engine/constants/promotion'
import type { Color } from '../../../../engine/types/board'
import type { PromotedPieceType } from '../../../../engine/types/move'
import styles from '../ChessBoard.module.css'
import ChessPiece from '../Piece/ChessPiece'

interface PromotionModalProps {
	color: Color
	onSelect: (type: PromotedPieceType) => void
}
const PromotionModal = (props: PromotionModalProps) => {
	const { color, onSelect } = props
	const handleSelect = onSelect
	const classNames = clsx(styles.modal, styles[color])

	return (
		<div className={classNames}>
			{PROMOTED_PIECE_TYPES.map((type) => (
				<button onClick={() => handleSelect(type)}>
					<ChessPiece className={styles.icon} piece={{ color, type }} />
				</button>
			))}
		</div>
	)
}

export default PromotionModal
