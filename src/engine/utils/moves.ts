import type { Color, Coordinates, File, Rank } from '../types/board'
import type { Shift } from '../types/move'

export const applyShift = (
	to: Coordinates,
	shift: Shift,
): Coordinates | undefined => {
	// Извлекаем текущую позицию: файл (буква) и ранг (цифра)
	const currentFile = to[0] as File
	const currentRank = parseInt(to[1], 10) as Rank

	// Определяем числовые индексы для файла (a=0, b=1, ..., h=7)
	const fileIndex = 'abcdefgh'.indexOf(currentFile)
	if (fileIndex === -1) return undefined // Некорректный файл

	// Применяем сдвиг к файлу и рангу
	const newFileIndex = fileIndex + shift.file
	const newRank = currentRank + shift.rank

	// Проверяем, что новая позиция находится в пределах доски
	if (newFileIndex < 0 || newFileIndex > 7 || newRank < 1 || newRank > 8) {
		return undefined // Выход за границы доски
	}

	// Преобразуем индекс файла обратно в букву
	const newFile = 'abcdefgh'[newFileIndex] as File

	// Формируем новую координату в формате Coordinates (`a1`–`h8`)
	return `${newFile}${newRank}` as Coordinates
}

export const applyDirection = (shift: Shift, color: Color): Shift =>
	color === 'white' ? shift : { ...shift, rank: shift.rank * -1 }
