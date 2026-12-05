export function findFewestInstructions(barcode: string): number {
	if (barcode.length <= 1) return 1;

	// The shortest possible instruction length is 1, the longest is equal to
	// the width of the barcode.
	for (let instructions = 1; instructions <= barcode.length; instructions++) {
		// Iterate over the first X positions of the barcode.
		let isMatch = true;

		// Iterate over the positions that cover the instructions length.
		for (let startPosition = 0; startPosition < instructions; startPosition++) {
			let instruction = barcode[startPosition];
			// Check if the instruction occurs at the interval of the length
			// of the instructions.
			for (let position = startPosition + instructions; position < barcode.length; position += instructions) {
				if (barcode[position] === instruction) continue;
				if (barcode[position] === '?') continue;

				if (instruction === '?') {
					instruction = barcode[position];
					continue;
				}

				isMatch = false;
				break;
			}
			if (!isMatch) break;
		}
		if (isMatch) return instructions;
	}

	return -1;
}
