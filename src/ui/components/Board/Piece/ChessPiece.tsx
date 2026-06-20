import type { Ref } from 'react'

import type { Color, Piece } from '../../../../engine/types/board'
import Bishop from './Bishop'
import King from './King'
import Knight from './Knight'
import Pawn from './Pawn'
import Queen from './Queen'
import Rook from './Rook'

export interface ChessPieceProps {
	ref?: Ref<SVGSVGElement>
	piece: Piece
	className?: string
}

export interface PieceProps {
	ref?: Ref<SVGSVGElement>
	color: Color
	className?: string
}

const ChessPiece = (props: ChessPieceProps) => {
	const { piece } = props
	switch (piece.type) {
		case 'pawn':
			return <Pawn {...props} color={piece.color} />
		case 'knight':
			return <Knight {...props} color={piece.color} />
		case 'bishop':
			return <Bishop {...props} color={piece.color} />
		case 'rook':
			return <Rook {...props} color={piece.color} />
		case 'queen':
			return <Queen {...props} color={piece.color} />
		case 'king':
			return <King {...props} color={piece.color} />
		default:
			return <></>
	}
}

export default ChessPiece
