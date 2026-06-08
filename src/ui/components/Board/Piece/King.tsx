import type { PieceProps } from './ChessPiece'
import styles from './ChessPiece.module.css'

const King = (props: PieceProps) => {
	const { color } = props

	return color === 'white' ? (
		<svg
			className={styles[color]}
			style={{
				fill: 'none',
				fillRule: 'evenodd',
				stroke: '#5c5957',
				strokeWidth: 1.5,
				strokeLinecap: 'round',
				strokeLinejoin: 'round',
			}}
			viewBox="0 0 45 45"
		>
			<g>
				<path d="M22.5 11.63V6" style={{ strokeLinejoin: 'miter' }} />
				<path d="M20 8h5" style={{ strokeLinejoin: 'miter' }} />
				<path
					d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"
					style={{
						fill: 'currentColor',
						strokeLinecap: 'butt',
						strokeLinejoin: 'miter',
					}}
				/>
				<path
					d="M12.5 37c5.5 3.5 14.5 3.5 20 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7"
					style={{ fill: 'currentColor' }}
				/>
				<path d="M12.5 30c5.5-3 14.5-3 20 0" />
				<path d="M12.5 33.5c5.5-3 14.5-3 20 0" />
				<path d="M12.5 37c5.5-3 14.5-3 20 0" />
			</g>
		</svg>
	) : (
		<svg
			className={styles[color]}
			style={{
				fill: 'none',
				fillOpacity: 1,
				fillRule: 'evenodd',
				stroke: 'currentColor',
				strokeWidth: 1.5,
				strokeLinecap: 'round',
				strokeLinejoin: 'round',
				strokeMiterlimit: 4,
				strokeDasharray: 'none',
				strokeOpacity: 1,
			}}
			viewBox="0 0 45 45"
		>
			<g>
				<path
					d="M 22.5,11.63 L 22.5,6"
					style={{ fill: 'none', strokeLinejoin: 'miter' }}
				/>
				<path
					d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25"
					style={{
						fill: 'currentColor',
						strokeLinecap: 'butt',
						strokeLinejoin: 'miter',
					}}
				/>
				<path
					d="M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37"
					style={{ fill: 'currentColor', stroke: 'currentColor' }}
				/>
				<path
					d="M 20,8 L 25,8"
					style={{ fill: 'none', strokeLinejoin: 'miter' }}
				/>
				<path
					d="M 32,29.5 C 32,29.5 40.5,25.5 38.03,19.85 C 34.15,14 25,18 22.5,24.5 L 22.5,26.6 L 22.5,24.5 C 20,18 10.85,14 6.97,19.85 C 4.5,25.5 13,29.5 13,29.5"
					style={{ fill: 'none', stroke: '#eeeed2' }}
				/>
				<path
					d="M 12.5,30 C 18,27 27,27 32.5,30"
					style={{ fill: 'none', stroke: '#eeeed2' }}
				/>
				<path
					d="M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5"
					style={{ fill: 'none', stroke: '#eeeed2' }}
				/>
				<path
					d="M 12.5,37 C 18,34 27,34 32.5,37"
					style={{ fill: 'none', stroke: '#eeeed2' }}
				/>
			</g>
		</svg>
	)
}

export default King
