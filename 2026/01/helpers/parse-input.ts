export type Input = string[];

/* ========================================================================== */

/**
 * Takes the input, splits it by line and returns it as an array sorted in
 * ascending order.
 */
export function parseInput(input: string): Input {
	return input.split('\n').sort();;
}
