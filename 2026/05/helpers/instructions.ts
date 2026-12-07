export function add(value: number, digit: number): number {
	return value === 0
		? digit
		: (value * 10) + digit;
}

export function backspace(value: number): number {
	return value < 10
		? 0
		: Math.floor(value / 10);
}

export function divide(value: number, divider: number): number {
	return Math.floor(value / divider);
}

export function multiply(value: number, multiplier: number): number {
	return value * multiplier;
}

export function replaceDigit(value: number, from: number, to: number): number {
	if (value === 0 && from === 0) return to;

	let result: number = 0;
	let divisor: number = 10 ** Math.floor(Math.log10(value));
	let remainder: number = value;

	while (divisor > 0) {
		const quotient = Math.floor(remainder / divisor);
		result += (quotient === from ? to : quotient) * divisor;
		remainder %= divisor;
		divisor = Math.floor(divisor / 10);
	}

	return result;
}

export function toOct(value: number): number {
	let result: number  = 0;
	let countVal: number  = 1;
	let remainingValue: number = value;

	while (remainingValue != 0) {
		// decimals remainder is calculated
		const remainder = Math.floor(remainingValue % 8);

		// storing the octalvalue
		result += remainder * countVal;

		// storing exponential value
		countVal = countVal * 10;
		remainingValue = Math.floor(remainingValue/8);
	}

	return result;
}
