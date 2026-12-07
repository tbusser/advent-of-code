import { processButtonPress } from './helpers/microwave.js';
import { parseInput, type Input } from './helpers/parse-input.js';

/* ========================================================================== */

const maxPresses: number = 3;

/* -------------------------------------------------------------------------- */

function testPermutations(currentValue: number, buttons: Input, keysPressed: number, reachableNumbers: Set<number>) {
	if (keysPressed === maxPresses) return;

	for (let index: number = 0; index < buttons.length; index++) {
		const newValue = processButtonPress(buttons[index], currentValue);
		reachableNumbers.add(newValue);
		testPermutations(newValue, buttons, keysPressed + 1, reachableNumbers);
	}
}

/* -------------------------------------------------------------------------- */

function solver(input: string): number {
	const buttons: Input = parseInput(input);
	const reachableNumbers = new Set<number>();

	for (let index: number = 0; index < buttons.length; index++) {
		// Press the initial button.
		const value: number = processButtonPress(buttons[index], 0);
		// If the result of the button press is 0, skip it.
		if (value === 0) continue;

		reachableNumbers.add(value);

		testPermutations(value, buttons, 1, reachableNumbers);
	}

	return reachableNumbers.values().reduce((sum, value) => sum + value, 0);
}

/* ========================================================================== */

export default {
	prompt: 'Sum of all reachable numbers with three presses',
	solver
} satisfies Solution;
