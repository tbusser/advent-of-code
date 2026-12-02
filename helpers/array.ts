export function chunk<T>(input: T[], size: number): T[][] {
	const output: T[][] = [];

	for (let index = 0; index < input.length; index += size) {
		output.push(input.slice(index, index + size));
	}

	return output;
}

/**
 * Wraps the index so it points to an item in the array.
 */
export function wrapIndex(index: number, length: number): number {
	return ((index % length) + length) % length;
}
