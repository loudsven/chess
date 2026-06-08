import clsx from 'clsx'
import { useEffect, useRef } from 'react'

import { FILES, RANKS } from '../../../engine/constants/board'
import type { Board } from '../../../engine/types/board'
import styles from './ChessBoard.module.css'

interface ChessBoardProps {
	board: Board
	isFlipped: boolean
}

const ChessBoard = (props: ChessBoardProps) => {
	const { isFlipped } = props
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
						return renderCell(file + rank)
					})
				})}
			</div>
		</div>
	)
}

const renderCell = (coord: string) => {
	return (
		<div className={styles.cell}>
			<div className={styles.coord}>{coord}</div>
		</div>
	)
}

export default ChessBoard
