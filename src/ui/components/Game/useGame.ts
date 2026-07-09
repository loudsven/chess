import { useMemo, useSyncExternalStore } from 'react'

import { Chess } from '../../../engine/public'

export function useGame() {
	const game = useMemo(() => new Chess(), [])

	const snapshot = useSyncExternalStore(game.subscribe, game.getSnapshot)

	return {
		...snapshot,
		move: game.move,
		moves: game.moves,
		handleResetButtonClick: game.reset,
	}
}
