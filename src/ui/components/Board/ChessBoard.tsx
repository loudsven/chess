import clsx from 'clsx'
import { useEffect, useRef } from 'react'

import { FILES, RANKS } from '../../../engine/constants/board'
import type { Board, Coordinates, Piece } from '../../../engine/types/board'
import styles from './ChessBoard.module.css'
import ChessPiece from './Piece/ChessPiece'

interface ChessBoardProps {
	board: Board
	isFlipped: boolean
	highlightedCoordinates: Coordinates[]
	onCellClick: (coordinates: Coordinates) => void
}

const ChessBoard = (props: ChessBoardProps) => {
	const { board, isFlipped, highlightedCoordinates, onCellClick } = props
	const classes = clsx(styles.board)
	const ranks = isFlipped ? RANKS : RANKS.toReversed()
	const files = isFlipped ? FILES.toReversed() : FILES
	const containerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const container = containerRef.current
		const observer = new ResizeObserver(([entry]) => {
			const { width, height } = entry.contentRect
			const size = Math.min(width, height)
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
						return renderCell({
							coordinates: (file + rank) as Coordinates,
							piece: board.get((file + rank) as Coordinates),
							isHighlighted: highlightedCoordinates.includes(
								(file + rank) as Coordinates,
							),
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
	onClick: (coordinates: Coordinates) => void
}

const renderCell = (props: CellProps) => {
	const { coordinates, piece, isHighlighted, onClick } = props

	const handleClick = (coordinates: Coordinates) => {
		onClick(coordinates)
	}

	const classes = clsx([styles.cell, isHighlighted && styles.highlighted])

	return (
		<div
			className={classes}
			key={coordinates}
			onClick={() => handleClick(coordinates)}
		>
			<div className={styles.coord}>{coordinates}</div>
			{piece && <ChessPiece piece={piece} />}
		</div>
	)
}

export default ChessBoard
