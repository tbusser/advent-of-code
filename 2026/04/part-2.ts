import { findFewestInstructions } from './helpers/find-fewest-instructions.js';
import { type Input, parseInput } from './helpers/parse-input.js';

/* ========================================================================== */


function solver(input: string): number {
	const data: Input = parseInput(input).join('');

	return findFewestInstructions(data);
}

/* ========================================================================== */

export default {
	prompt: 'Fewest number of instruction for the full barcode',
	solver
} satisfies Solution;
