import { multiplyIds, sortDescending } from './helpers/multiply-ids.js';
import { type Input, parseInput } from './helpers/parse-input.js';

/* ========================================================================== */

function solver(input: string): number {
	const ids: Input = parseInput(input);

	return multiplyIds(ids, sortDescending);
}

/* ========================================================================== */

export default {
	prompt: 'Multiplying the three most common IDs gives',
	solver
} satisfies Solution;
