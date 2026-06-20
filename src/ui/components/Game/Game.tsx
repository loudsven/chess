import { useState } from 'react'

import { INITIAL_FEN } from '../../../engine/constants/fen'
import { simulateMove } from '../../../engine/moves/simulation'
import { generateValidMoves } from '../../../engine/rules/moves'
import type { Coordinates } from '../../../engine/types/board'
import type { GameState } from '../../../engine/types/game-state'
import type { Move, PromotedPieceType } from '../../../engine/types/move'
import { parseFen } from '../../../engine/utils/fen'
import ChessBoard from '../Board/ChessBoard'

export const Game = () => {
	const [gameState, setGameState] = useState<GameState>(parseFen(INITIAL_FEN))
	const [isFlipped, setIsFlipped] = useState(false)
	const [selectedCellWithPiece, setSelectedCellWithPiece] =
		useState<Coordinates | null>(null)
	const [promotionMove, setPromotionMove] = useState<Move | null>(null)
	const handleFlipButton = () => {
		setIsFlipped((prev) => !prev)
	}

	const validMoves: Move[] = selectedCellWithPiece
		? generateValidMoves(selectedCellWithPiece, gameState)
		: []

	const handleCellClick = (coordinates: Coordinates) => {
		setPromotionMove(null)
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
				const move = validMoves.find((move) => move.to === coordinates)
				if (move) {
					if (move.type === 'promotion') {
						setPromotionMove(move)
					} else {
						setGameState((prev) => {
							setSelectedCellWithPiece(null)
							return simulateMove(move, prev)
						})
					}
				}
			}
		}
	}

	const handlePromotionSelect = (type: PromotedPieceType) => {
		if (promotionMove && promotionMove.type === 'promotion') {
			const move: Move = { ...promotionMove, promotedPieceType: type }
			setGameState((prev) => {
				setPromotionMove(null)
				setSelectedCellWithPiece(null)
				return simulateMove(move, prev)
			})
		}
	}

	return (
		<>
			<button onClick={handleFlipButton}>Flip</button>
			<ChessBoard
				board={gameState.board}
				currentTurn={gameState.currentTurn}
				highlightedCoordinates={validMoves.map((move) => move.to)}
				isFlipped={isFlipped}
				promotionCoordinates={promotionMove ? promotionMove.to : undefined}
				onCellClick={handleCellClick}
				onPromotionSelect={handlePromotionSelect}
			/>
		</>
	)
}
