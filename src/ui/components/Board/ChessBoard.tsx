import clsx from 'clsx'
import { useEffect, useRef } from 'react'

import { FILES, RANKS } from '../../../engine/constants/board'
import type { Board, Coordinates } from '../../../engine/types/board'
import type { PromotedPieceType } from '../../../engine/types/move'
import styles from './ChessBoard.module.css'
import ChessCell from './ChessCell/ChessCell'
import { calculateChessBoardSize } from './utils'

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

		if (!container) {
			return
		}

		const observer = new ResizeObserver(([entry]) => {
			if (!entry) return
			const size = calculateChessBoardSize(entry.contentRect)
			container.style.setProperty('--size', `${size - 1}px`)
		})

		observer.observe(container)

		return () => observer.disconnect()
	}, [containerRef])

	const handleCellClick = onCellClick
	const handlePromotionSelect = onPromotionSelect

	return (
		<div className={styles.container} ref={containerRef}>
			<div className={classes}>
				{ranks.map((rank) => {
					return files.map((file) => {
						const coordinates = (file + rank) as Coordinates
						return (
							<ChessCell
								coordinates={coordinates}
								isHighlighted={highlightedCoordinates.includes(coordinates)}
								isPromotionModalShown={promotionCoordinates === coordinates}
								key={coordinates}
								piece={board.get(coordinates)}
								onClick={handleCellClick}
								onPromotionSelect={handlePromotionSelect}
							/>
						)
					})
				})}
			</div>
		</div>
	)
}

export default ChessBoard
