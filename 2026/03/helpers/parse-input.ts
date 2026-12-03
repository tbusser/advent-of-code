export type Input = {
	size: number;
	treePositions: Set<number>;
};

/* ========================================================================== */

export function parseInput(input: string): Input {
	let index: number = 0;
	const treePositions = new Set<number>();

	// Remove the newlines so the whole grid is a single line.
	for (const letter of input.replaceAll('\n', '')) {
		if (letter === '#') treePositions.add(index);
		index++;
	}

	return {
		size: input.indexOf('\n'),
		treePositions
	};
}
