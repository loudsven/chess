import { useState } from 'react'

import ChessBoard from '../Board/ChessBoard'
import { GameOverModal } from '../GameOverModal/GameOverModal'
import { useBoardInteraction } from './useBoardInteraction'
import { useGame } from './useGame'

export const Game = () => {
	const { board, turn, move, status, moves, handleResetButtonClick } = useGame()

	const [isFlipped, setIsFlipped] = useState(false)

	const interaction = useBoardInteraction({
		board,
		turn,
		move,
		moves,
	})

	const handleFlipBoardButtonClick = () => setIsFlipped((prev) => !prev)

	return (
		<>
			<button onClick={handleFlipBoardButtonClick}>Flip</button>

			<ChessBoard
				board={board}
				currentTurn={turn}
				highlightedCoordinates={interaction.highlightedCoordinates}
				isFlipped={isFlipped}
				promotionCoordinates={interaction.promotionCoordinates}
				onCellClick={interaction.handleCellClick}
				onPromotionSelect={interaction.handlePromotionSelect}
			/>
			<GameOverModal status={status} onNewGame={handleResetButtonClick} />
		</>
	)
}
