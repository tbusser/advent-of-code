import { type Waypoint } from './helpers/types.js';

/* ========================================================================== */

const waypoints: Record<Waypoint, number> = {
	r: 0,
	o: 1,
	y: 2,
	g: 3,
	b: 4,
	v: 5
};

/* ========================================================================== */

function solver(input: string): number {
	const program: Waypoint[] = input.split('') as Waypoint[];
	let lastIndex: number = 0;
	let distance: number = 0;

	for (const instruction of program) {
		const currentIndex: number = waypoints[instruction];

		if (currentIndex > lastIndex) {
			distance += currentIndex - lastIndex;
		} else {
			distance += (6 - lastIndex) + currentIndex;
		}

		lastIndex = currentIndex;
	}

	return distance;
}

/* ========================================================================== */

export default {
	prompt: 'Distance traveled after running the program',
	solver
} satisfies Solution;
