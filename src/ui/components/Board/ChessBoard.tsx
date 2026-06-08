import clsx from 'clsx'
import { useEffect, useRef } from 'react'

import { FILES, RANKS } from '../../../engine/constants/board'
import type { Board, Coordinates, Piece } from '../../../engine/types/board'
import styles from './ChessBoard.module.css'
import ChessPiece from './Piece/ChessPiece'

interface ChessBoardProps {
	board: Board
	isFlipped: boolean
}

const ChessBoard = (props: ChessBoardProps) => {
	const { board, isFlipped } = props
	const classes = clsx(styles.board)
	const ranks = isFlipped ? RANKS : RANKS.toReversed()
	const files = isFlipped ? FILES.toReversed() : FILES
	const containerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const container = containerRef.current
		const observer = new ResizeObserver(([entry]) => {
			const size = Math.min(entry.contentRect.width, entry.contentRect.height)
			container?.style.setProperty('--size', `${size}px`)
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
}

const renderCell = (props: CellProps) => {
	const { coordinates, piece } = props
	return (
		<div className={styles.cell} key={coordinates}>
			<div className={styles.coord}>{coordinates}</div>
			{piece && <ChessPiece piece={piece} />}
		</div>
	)
}

export default ChessBoard
