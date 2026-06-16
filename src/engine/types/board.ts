export type File = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h'
export type Rank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
export type Coordinates = `${File}${Rank}`
export type Color = 'white' | 'black'
export type PieceType = 'pawn' | 'knight' | 'bishop' | 'rook' | 'queen' | 'king'
export type Piece = {
	id: string
	color: Color
	type: PieceType
}
export type Board = Map<Coordinates, Piece>
