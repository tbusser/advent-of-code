import { parseInput } from './helpers/parse-input.js';

/* ========================================================================== */

function solver(input: string): number {
	const { size, treePositions} = parseInput(input);

	// Determine first index of last row, this row doesn't need to be processed.
	const startIndexLastRow: number = size * (size - 1);

	let squareCount: number = 0;

	// Evaluate all tree positions.
	treePositions.forEach(leftTop => {
		// Trees on the last row can never form a new square.
		if (leftTop >= startIndexLastRow) return;

		const currentRow = Math.floor(leftTop / size);
		const maxSteps = size - currentRow - 1;
		// Calculate the number of steps available from the current tree till
		// the end of its row.
		const maxHorizontalSteps = size - (leftTop % size) - 1;

		// When there are no horizontal steps don't process the tree.
		if (maxHorizontalSteps === 0) return;

		for (let horizontalSteps = 1; horizontalSteps <= maxHorizontalSteps; horizontalSteps++) {
			const maxVerticalSteps = maxSteps - horizontalSteps;

			for (let verticalSteps = 0; verticalSteps <= maxVerticalSteps; verticalSteps++) {
				// If the left bottom would fall outside of the grid, no need
				// to continue.
				if ((leftTop % size) - verticalSteps < 0 ) continue;

				const rightTop = leftTop + horizontalSteps + (verticalSteps * size);
				if (!treePositions.has(rightTop)) continue;

				const rightBottom = rightTop + (horizontalSteps * size) - verticalSteps;
				if (!treePositions.has(rightBottom)) continue;

				const leftBottom = leftTop - verticalSteps + (horizontalSteps * size);
				if (treePositions.has(leftBottom)) squareCount++;

			}
		}
	});

	return squareCount;
}

/* ========================================================================== */

export default {
	prompt: 'Number of (rotated) squares in the map',
	solver
} satisfies Solution;
