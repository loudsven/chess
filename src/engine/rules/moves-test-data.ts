export const TEST_FEN = {
	WHITE_KING_IN_CHECK_ROOK: 'r7/8/8/8/8/8/8/K7 w - - 0 1',
	BLACK_KING_IN_CHECK_BISHOP: '8/8/8/7k/8/8/8/3B4 w - - 0 1',
	KING_IN_CHECK_KNIGHT: '8/8/6n1/4K3/8/8/8/8 w - - 0 1',
	KING_NOT_ATTACKED: '8/2q5/8/8/8/8/8/4K3 w - - 0 1',
	KING_IN_CHECK_PAWN: '8/8/8/8/4p3/3K4/8/8 w - - 0 1',
	BLOCKED_BY_OWN_PIECES: '4r3/8/8/8/8/8/4P3/4K3 w - - 0 1',
	BLOCKED_BY_ENEMY_PIECES: '4r3/8/8/8/8/4p3/8/4K3 w - - 0 1',
}

export const VALID_MOVES_FEN = {
	CHECK_SHOULD_BE_BLOCKED:
		'rnb1kbnr/pppppppp/4q3/8/2N5/8/PPPP1PPP/R1BQKBNR w KQkq - 0 1',
	KEEP_BLOCK_OR_TAKE_ATTACKER:
		'rnb1kbnr/pppppppp/4q3/8/8/1B6/PPPPRPPP/RN1QKBN1 w Qkq - 0 1',
	TAKE_ATTACKER: 'rnb1kbnr/pppppppp/4q3/8/8/1B6/PPPP1PPP/RN1QKBN1 w Qkq - 0 1',
	PINNED_PAWN: 'rnb1kbnr/pppp1ppp/8/8/1q6/4p3/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
	CASTLE_UNDER_CHECK:
		'rnb1kbnr/pppppppp/8/4q3/8/8/PPPP1PPP/RNBQK2R w KQkq - 0 1',
	CAN_CASTLE: 'rnbqkbnr/pppppppp/8/8/8/8/PPPP1PPP/RNBQK2R w KQkq - 0 1',
	QUEEN_CASTLE: 'rnbqkbnr/pppppppp/8/8/8/8/PPPP1PPP/R3KBNR w KQkq - 0 1',
}
