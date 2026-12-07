export type Input = number[];

/* ========================================================================== */

export function parseInput(input: string): Input[] {
	const lines = input.split('\n');

	return lines.map(line => {
		const [source, rawDestinations] = line.split('-');
		const destinations = rawDestinations.split(',').map(Number);

		return [Number(source), ...destinations];
	});
}
