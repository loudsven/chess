import type { DrawReason, GameStatus } from '../../../engine/types/game-state'
import King from '../Board/Piece/King'
import styles from './GameOverModal.module.css'

interface GameOverModalProps {
	status: GameStatus
	onNewGame?: () => void
}

const DRAW_REASON: Record<DrawReason, string> = {
	stalemate: 'Stalemate',
	'draw-agreement': 'Draw agreement',
	'threefold-repetition': 'Threefold repetition',
	'fifty-move-rule': '50-move rule',
	'insufficient-material': 'Insufficient material',
}

export const GameOverModal = ({ status, onNewGame }: GameOverModalProps) => {
	if (!status.isOver) {
		return null
	}

	const isCheckmate = status.reason === 'checkmate'

	const winner =
		isCheckmate && status.winner
			? status.winner === 'white'
				? 'White'
				: 'Black'
			: null

	const handleNewGameClick = () => {
		onNewGame?.()
	}

	return (
		<div className={styles.backdrop}>
			<div className={styles.modal}>
				<div className={styles.icon}>
					{isCheckmate ? <King color={status.winner} /> : '🤝'}
				</div>

				<h2 className={styles.title}>{isCheckmate ? 'Checkmate' : 'Draw'}</h2>

				{winner ? (
					<div className={styles.winnerBadge}>
						<div
							className={`${styles.winnerDot} ${
								winner === 'White' ? styles.white : styles.black
							}`}
						/>
						<span>{winner} wins</span>
					</div>
				) : (
					<p className={styles.drawReason}>
						{status.winner === null && DRAW_REASON[status.reason]}
					</p>
				)}

				{onNewGame && (
					<button
						className={styles.button}
						type="button"
						onClick={handleNewGameClick}
					>
						New Game
					</button>
				)}
			</div>
		</div>
	)
}
