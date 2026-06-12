import clsx from 'clsx'
import { useEffect, useRef } from 'react'

import { FILES, RANKS } from '../../../engine/constants/board'
import type { Board, Coordinates, Piece } from '../../../engine/types/board'
import type { PromotedPieceType } from '../../../engine/types/move'
import styles from './ChessBoard.module.css'
import ChessPiece from './Piece/ChessPiece'
import PromotionModal from './PromotionModal/PromotionModal'
import { calculateChessBoardSize, calculatePromotionColor } from './utils'

interface ChessBoardProps {
	board: Board
	isFlipped: boolean
	highlightedCoordinates: Coordinates[]
	promotionCoordinates?: Coordinates
	onPromotionSelect: (type: PromotedPieceType) => void
	onCellClick: (coordinates: Coordinates) => void
}

const ChessBoard = (props: ChessBoardProps) => {
	const {
		board,
		isFlipped,
		highlightedCoordinates,
		promotionCoordinates,
		onPromotionSelect,
		onCellClick,
	} = props
	const classes = clsx(styles.board, { [styles.flipped]: isFlipped })
	const ranks = isFlipped ? RANKS : RANKS.toReversed()
	const files = isFlipped ? FILES.toReversed() : FILES
	const containerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const container = containerRef.current
		const observer = new ResizeObserver(([entry]) => {
			const size = calculateChessBoardSize(entry.contentRect)
			container?.style.setProperty('--size', `${size - 1}px`)
		})

		if (!container) {
			return
		}

		observer.observe(container)

		return () => observer.disconnect()
	}, [])

	return (
		<div className={styles.container} ref={containerRef}>
			<div className={classes}>
				{ranks.map((rank) => {
					return files.map((file) => {
						const coordinates = (file + rank) as Coordinates
						return renderCell({
							coordinates,
							piece: board.get(coordinates),
							isHighlighted: highlightedCoordinates.includes(coordinates),
							isPromotionModalShown: promotionCoordinates === coordinates,
							onSelect: onPromotionSelect,
							onClick: onCellClick,
						})
					})
				})}
			</div>
		</div>
	)
}
interface CellProps {
	coordinates: Coordinates
	piece?: Piece
	isHighlighted: boolean
	isPromotionModalShown: boolean
	onSelect: (type: PromotedPieceType) => void
	onClick: (coordinates: Coordinates) => void
}

const renderCell = (props: CellProps) => {
	const {
		coordinates,
		piece,
		isHighlighted,
		isPromotionModalShown,
		onSelect,
		onClick,
	} = props

	const handleClick = (coordinates: Coordinates) => {
		onClick(coordinates)
	}

	const handleSelect = onSelect

	const classes = clsx([styles.cell, isHighlighted && styles.highlighted])

	return (
		<div
			className={classes}
			key={coordinates}
			onClick={() => handleClick(coordinates)}
		>
			<div className={styles.coord}>{coordinates}</div>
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

export default ChessBoard
