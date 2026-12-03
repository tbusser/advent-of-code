import { parseInput } from './helpers/parse-input.js';

/* ========================================================================== */

function solver(input: string): number {
	const { size, treePositions} = parseInput(input);

	// Determine first index of last row, this row doesn't need to be processed.
	const startIndexLastRow: number = size * (size - 1);

	let squareCount: number = 0;

	// Evaluate all tree positions.
	treePositions.forEach(leftTop => {
		// If the tree location is at the last row, skip it.
		if (leftTop >= startIndexLastRow) return;

		const upperLimit = (Math.floor(leftTop / size) * size) + size - 1;
		// If the tree location is at the last column of a row, skip it.
		if (leftTop === upperLimit) return;

		// Determine how many steps are available to the right or bottom, the
		// fewest available steps wins.
		const maxSteps = Math.min(
			size - 1 - Math.floor(leftTop / size), // number of rows below
			upperLimit - leftTop, // number of size right
		);

		for (let step = 1; step <= maxSteps; step++) {
			// Check if there is a tree to the right.
			if (!treePositions.has(leftTop + step)) continue;
			// Check if there is a tree below.
			if (!treePositions.has(leftTop + (step * size))) continue;
			// If there is a tree at the diagonal, a square has been found.
			if (treePositions.has(leftTop + (step * size) + step)) squareCount++;
		}
	});

	return squareCount;
}

/* ========================================================================== */

export default {
	prompt: 'Number of squares in the map',
	solver
} satisfies Solution;
