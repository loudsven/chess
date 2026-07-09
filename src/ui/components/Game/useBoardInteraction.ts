import { useMemo, useState } from 'react'

import type { Board, Color, Coordinates } from '../../../engine/types/board'
import type { Move, PromotedPieceType } from '../../../engine/types/move'

type InteractionState =
	| { type: 'idle' }
	| {
			type: 'selected'
			from: Coordinates
			moves: Move[]
	  }
	| {
			type: 'promotion'
			move: Extract<Move, { type: 'promotion' }>
	  }

interface UseBoardInteractionProps {
	board: Board
	turn: Color
	moves: (from: Coordinates) => Move[]
	move: (move: Move) => void
}

export const useBoardInteraction = ({
	board,
	turn,
	moves,
	move,
}: UseBoardInteractionProps) => {
	const [state, setState] = useState<InteractionState>({
		type: 'idle',
	})

	const highlightedCoordinates = useMemo(() => {
		if (state.type !== 'selected') return []

		return state.moves.map((m) => m.to)
	}, [state])

	const promotionCoordinates =
		state.type === 'promotion' ? state.move.to : undefined

	const handleCellClick = (coordinates: Coordinates) => {
		switch (state.type) {
			case 'idle': {
				if (!board.has(coordinates)) return

				const piece = board.get(coordinates)!

				if (piece.color !== turn) return

				setState({
					type: 'selected',
					from: coordinates,
					moves: moves(coordinates),
				})

				return
			}

			case 'selected': {
				if (board.has(coordinates)) {
					const piece = board.get(coordinates)!

					if (piece.color === turn) {
						setState({
							type: 'selected',
							from: coordinates,
							moves: moves(coordinates),
						})
						return
					}
				}

				const selectedMove = state.moves.find((m) => m.to === coordinates)

				if (!selectedMove) {
					setState({ type: 'idle' })
					return
				}

				if (selectedMove.type === 'promotion') {
					setState({
						type: 'promotion',
						move: selectedMove,
					})
					return
				}

				move(selectedMove)

				setState({
					type: 'idle',
				})

				return
			}

			case 'promotion':
				return
		}
	}

	const handlePromotionSelect = (piece: PromotedPieceType) => {
		if (state.type !== 'promotion') return

		move({
			...state.move,
			promotedPieceType: piece,
		})

		setState({
			type: 'idle',
		})
	}

	return {
		highlightedCoordinates,
		promotionCoordinates,
		handleCellClick,
		handlePromotionSelect,
	}
}
