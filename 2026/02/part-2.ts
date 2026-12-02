import { wrapIndex } from '@helpers/array.js';
import { type Waypoint } from './helpers/types.js';

/* ========================================================================== */

const waypoints: Waypoint[] = ['r', 'o', 'y', 'g', 'b', 'v'];

/* ========================================================================== */

function solver(program: string): number {
	let stopsToMake = program.length;

	const stopsPerWaypoint: Record<Waypoint, number> = {
		r: 0,
		o: 0,
		y: 0,
		g: 0,
		b: 0,
		v: 0
	};

	// Count how many times each waypoint is in the program.
	for (const instruction of program) stopsPerWaypoint[instruction as Waypoint]++;

	let currentIndex: number = 0;
	let distance: number = 0;

	while (true) {
		const currentWaypoint = waypoints[currentIndex];
		distance += stopsPerWaypoint[currentWaypoint] * 6;
		stopsToMake -= stopsPerWaypoint[currentWaypoint];
		stopsPerWaypoint[currentWaypoint] = 0;

		if (stopsToMake === 0) break;

		for (let steps = 1; steps < 6; steps++) {
			const nextIndex = wrapIndex(currentIndex - steps, 6);
			const nextWaypoint = waypoints[nextIndex];
			if (stopsPerWaypoint[nextWaypoint] === 0) continue;

			distance += 6 - steps;
			stopsPerWaypoint[nextWaypoint]--;
			stopsToMake--;
			currentIndex = nextIndex;
			break;
		}
	}


	return distance;
}

/* ========================================================================== */

export default {
	prompt: 'Maximized travel distance',
	solver
} satisfies Solution;
