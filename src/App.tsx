import { useState } from 'react'

import { INITIAL_FEN } from './engine/constants/fen'
import { parseFen } from './engine/utils/fen'
import ChessBoard from './ui/components/Board/ChessBoard'

function App() {
	const state = parseFen(INITIAL_FEN)
	const [isFlipped, setIsFlipped] = useState(false)

	const handleFlipButton = () => {
		setIsFlipped((prev) => !prev)
	}

	return (
		<>
			<button onClick={handleFlipButton}>Flip</button>
			<ChessBoard board={state.board} isFlipped={isFlipped} />
		</>
	)
}

export default App
