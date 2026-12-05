import { findFewestInstructions } from './helpers/find-fewest-instructions.js';
import { type Input, parseInput } from './helpers/parse-input.js';

/* ========================================================================== */

function solver(input: string): number {
	const barcodes: Input[] = parseInput(input);

	return barcodes.reduce((sum, barcode) => sum + findFewestInstructions(barcode), 0);
}

/* ========================================================================== */

export default {
	prompt: 'Total number of required instructions',
	solver
} satisfies Solution;
