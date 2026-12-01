import { multiplyIds, sortAscending } from './helpers/multiply-ids.js';
import { type Input, parseInput } from './helpers/parse-input.js';

/* ========================================================================== */

function solver(input: string): number {
	const ids: Input = parseInput(input);

	return multiplyIds(ids, sortAscending);
}

/* ========================================================================== */

export default {
	prompt: 'Multiplying the three least common IDs gives',
	solver
} satisfies Solution;
