import { add, backspace, divide, multiply, replaceDigit, toOct } from './instructions.js';

/* ========================================================================== */

type ZeroParameterButton = {
	type: 'backspace' | 'toOct';
};

type OneParameterButton = {
	type: 'add' | 'divide' | 'multiply',
	value: number;
};

type ReplaceButton = {
	from: number;
	to: number;
	type: 'replace';
};

/* ========================================================================== */

export type Button = ZeroParameterButton | OneParameterButton | ReplaceButton;

/* -------------------------------------------------------------------------- */

export function processButtonPress(button: Button, value: number): number {
	switch (button.type) {
		case 'add': return add(value, button.value);

		case 'backspace': return backspace(value);

		case 'divide': return divide(value, button.value);

		case 'multiply': return multiply(value, button.value);

		case 'replace': return replaceDigit(value, button.from, button.to);

		case 'toOct': return toOct(value);
	}
}
