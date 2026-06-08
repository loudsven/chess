import type { Color, Piece } from '../../../../engine/types/board'
import Bishop from './Bishop'
import King from './King'
import Knight from './Knight'
import Pawn from './Pawn'
import Queen from './Queen'
import Rook from './Rook'

interface ChessPieceProps {
	piece: Piece
}

export interface PieceProps {
	color: Color
}

const ChessPiece = (props: ChessPieceProps) => {
	const { piece } = props
	switch (piece.type) {
		case 'pawn':
			return <Pawn color={piece.color} />
		case 'knight':
			return <Knight color={piece.color} />
		case 'bishop':
			return <Bishop color={piece.color} />
		case 'rook':
			return <Rook color={piece.color} />
		case 'queen':
			return <Queen color={piece.color} />
		case 'king':
			return <King color={piece.color} />
		default:
			return <></>
	}
}

export default ChessPiece
