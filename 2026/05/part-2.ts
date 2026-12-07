import { processButtonPress } from './helpers/microwave.js';
import { parseInput, type Input } from './helpers/parse-input.js';

/* ========================================================================== */

function solver(input: string): number {
	const buttons: Input = parseInput(input);
	const reachableNumbers = new Set<number>();
	const stack: number[] = [0];

	while (stack.length > 0) {
		const currentValue = stack.pop() as number;

		for (const button of buttons) {
			const nextValue: number = processButtonPress(button, currentValue);
			if (nextValue > 9999) continue;

			if (!reachableNumbers.has(nextValue)) {
				reachableNumbers.add(nextValue);
				stack.push(nextValue);
			}
		}
	}

	return reachableNumbers.values().reduce((sum, value) => sum + value, 0);
}

/* ========================================================================== */

export default {
	prompt: 'Sum of all reachable numbers for any number of presses',
	solver
} satisfies Solution;
