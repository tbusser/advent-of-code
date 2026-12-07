import { type Button } from './microwave.js';

/* ========================================================================== */

export type Input = Array<Button>;

/* -------------------------------------------------------------------------- */

export function parseInput(input: string): Input {
	const rawButtons = input.replaceAll(/\[|\]/g, '').split(' ');

	return rawButtons.map<Button>(button => {
		if (button.length === 1) {
			return { type: 'add', value: Number(button) };
		} else if (button === 'bksp') {
			return { type: 'backspace' };
		} else if (button === 'oct') {
			return { type: 'toOct' };
		} else if (button.startsWith('*')) {
			return { type: 'multiply', value: Number(button[1]) };
		} else if (button.startsWith('/')) {
			return { type: 'divide', value: Number(button[1]) };
		} else {
			return { type: 'replace', from: Number(button[0]), to: Number(button[3]) };
		}
	});
}
