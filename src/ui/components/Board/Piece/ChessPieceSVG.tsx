import clsx from 'clsx'

import type { Color } from '../../../../engine/types/board'
import styles from './ChessPiece.module.css'

interface ChessPieceSVGProps extends React.SVGProps<SVGSVGElement> {
	color: Color
}

const ChessPieceSVG: React.FC<ChessPieceSVGProps> = (props) => {
	const { color, className, children } = props
	const classNames = clsx(styles[color], className)

	return (
		<svg {...props} className={classNames} viewBox="0 0 45 45">
			{children}
		</svg>
	)
}
export default ChessPieceSVG
