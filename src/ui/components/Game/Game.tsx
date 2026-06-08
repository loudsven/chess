import { useState } from 'react'

import { INITIAL_FEN } from '../../../engine/constants/fen'
import { simulateMove } from '../../../engine/moves/simulation'
import { generateValidMoves } from '../../../engine/rules/moves'
import type { Coordinates } from '../../../engine/types/board'
import type { GameState } from '../../../engine/types/game-state'
import type { Move } from '../../../engine/types/move'
import { parseFen } from '../../../engine/utils/fen'
import ChessBoard from '../Board/ChessBoard'

export const Game = () => {
	const [gameState, setGameState] = useState<GameState>(parseFen(INITIAL_FEN))
	const [isFlipped, setIsFlipped] = useState(false)
	const [selectedCellWithPiece, setSelectedCellWithPiece] =
		useState<Coordinates | null>(null)

	const handleFlipButton = () => {
		setIsFlipped((prev) => !prev)
	}

	const validMoves: Move[] = selectedCellWithPiece
		? generateValidMoves(selectedCellWithPiece, gameState)
		: []

	const handleCellClick = (coordinates: Coordinates) => {
		const { board, currentTurn } = gameState
		if (!selectedCellWithPiece) {
			if (board.has(coordinates)) {
				if (board.get(coordinates)!.color === currentTurn) {
					setSelectedCellWithPiece(coordinates)
				}
			}
		} else {
			if (
				board.has(coordinates) &&
				board.get(coordinates)!.color === currentTurn
			) {
				setSelectedCellWithPiece(coordinates)
			} else {
				if (validMoves.some((move) => move.to === coordinates)) {
					setGameState((prev) => {
						setSelectedCellWithPiece(null)
						return simulateMove(
							validMoves.find((move) => move.to === coordinates)!,
							prev,
						)
					})
				}
			}
		}
	}

	return (
		<>
			<button onClick={handleFlipButton}>Flip</button>
			<ChessBoard
				board={gameState.board}
				highlightedCoordinates={validMoves.map((move) => move.to)}
				isFlipped={isFlipped}
				onCellClick={handleCellClick}
			/>
		</>
	)
}
