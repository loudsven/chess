import {
	DragDropProvider,
	type DragEndEvent,
	type DragStartEvent,
} from '@dnd-kit/react'
import clsx from 'clsx'
import { useEffect, useRef } from 'react'

import { FILES, RANKS } from '../../../engine/constants/board'
import type { Board, Color, Coordinates } from '../../../engine/types/board'
import type { PromotedPieceType } from '../../../engine/types/move'
import styles from './ChessBoard.module.css'
import ChessCell from './ChessCell/ChessCell'
import { calculateChessBoardSize } from './utils'

interface ChessBoardProps {
	board: Board
	isFlipped: boolean
	highlightedCoordinates: Coordinates[]
	promotionCoordinates?: Coordinates
	currentTurn: Color
	onPromotionSelect: (type: PromotedPieceType) => void
	onCellClick: (coordinates: Coordinates) => void
}

const ChessBoard = (props: ChessBoardProps) => {
	const {
		board,
		isFlipped,
		highlightedCoordinates,
		promotionCoordinates,
		currentTurn,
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

	const handleDragStart = (event: DragStartEvent) => {
		if (event.operation.canceled) return

		if (event.operation.source) {
			const coordinates = event.operation.source.data.from
			onCellClick(coordinates)
		}
	}
	const handleDragEnd = (event: DragEndEvent) => {
		if (event.operation.canceled) return

		if (event.operation.target) {
			const coordinates = event.operation.target.data.coordinates
			setTimeout(() => {
				onCellClick(coordinates)
			}, 0)
		}
	}

	return (
		<DragDropProvider onDragEnd={handleDragEnd} onDragStart={handleDragStart}>
			<div className={styles.container} ref={containerRef}>
				<div className={classes}>
					{ranks.map((rank) => {
						return files.map((file) => {
							const coordinates = (file + rank) as Coordinates
							return (
								<ChessCell
									coordinates={coordinates}
									currentTurn={currentTurn}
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
		</DragDropProvider>
	)
}

export default ChessBoard
