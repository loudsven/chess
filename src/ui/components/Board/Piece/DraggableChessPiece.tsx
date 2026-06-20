import { useDraggable } from '@dnd-kit/react'

import type { Coordinates } from '../../../../engine/types/board'
import ChessPiece, { type ChessPieceProps } from './ChessPiece'

export interface DraggableChessPieceProps extends ChessPieceProps {
	from: Coordinates
	isDisabled?: boolean
}

const DraggableChessPiece = (props: DraggableChessPieceProps) => {
	const { piece, from, isDisabled } = props
	const { ref } = useDraggable({
		id: from, // wrong id to disable move animation but keep cancel animation coz of animation bug
		data: { from },
		disabled: isDisabled,
	})

	return <ChessPiece piece={piece} ref={ref} />
}

export default DraggableChessPiece
