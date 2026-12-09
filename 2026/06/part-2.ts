import { type Input, LightGraph, parseInput } from './helpers/parse-input.js';

/* ========================================================================== */

type Coordinate = { x: number; y: number };
type StackItem = { node: number, steps: number };
type CoordinateTransform = (coordinate: Coordinate) => Coordinate;

/* ========================================================================== */

// All nodes are 1-based, add a filler coordinate at index 0 so the index and
// node ID will match.
const destinations: Coordinate[] = [
	{x: 0, y: 0}, { x: 47, y: 30 }, { x: 29, y: 59 }, { x: 56, y: 35 }
];
const targetNode: number = 2026;
const transformations: CoordinateTransform[] = [
	(c) => c,
	(c) => ({ x: -c.x, y: c.y }),
	(c) => ({ x: c.x, y: -c.y }),
	(c) => ({ x: -c.x, y: -c.y }),
	(c) => ({ x: c.y, y: c.x }),
	(c) => ({ x: -c.y, y: c.x }),
	(c) => ({ x: c.y, y: -c.x }),
	(c) => ({ x: -c.y, y: -c.x }),
];

/* ========================================================================== */

function findStepsFromCorner(cornerNode: number, graph: LightGraph): number[] {
	const visited = new Set<number>([cornerNode]);
	const queue = [{ node: cornerNode, steps: 0 }];
	const stepsByNode = new Array(graph.nodes.length + 1).fill(0);

	while (queue.length > 0) {
		const item = queue.shift() as StackItem;

		for (const neighbor of (graph.getAdjacentNodes(item.node)?.keys() ?? [])) {
			if (visited.has(neighbor)) continue;
			visited.add(neighbor);
			stepsByNode[neighbor] = item.steps + 1;
			queue.push({ node: neighbor, steps: item.steps + 1 });
		}
	}

	return stepsByNode;
}

function isEqual(a: Coordinate, b: Coordinate): boolean {
	return a.x === b.x && a.y === b.y;
}

function makeTransformWithDelta(
	transform: CoordinateTransform,
	deltaX: number,
	deltaY: number
): (coordinate: Coordinate) => Coordinate {
	return coordinate => {
		const transformedNode = transform(coordinate);

		return {
			x: transformedNode.x + deltaX,
			y: transformedNode.y + deltaY
		};
	};
}

function mapNodesToCoordinates(data: Input): Record<number, Coordinate> {
	const { cornerNodes, graph, size } = data;

	// Get the BFS distance from the first corner to all the other nodes in the
	// graph. This equals the Manhattan distance
	const stepsFromFirstCorner = findStepsFromCorner(cornerNodes[0], graph );
	const adjacentCorner = stepsFromFirstCorner[cornerNodes[1]] > stepsFromFirstCorner[cornerNodes[2]]
		? cornerNodes[2] : cornerNodes[1];
	// Get the BFS distance from a corner adjacent to the first corner.
	const stepsFromAdjacentCorner = findStepsFromCorner(adjacentCorner, graph);

	/**
	 * Computes the frame coordinate of one node from its BFS distances to the
	 * two adjacent corners.
	 *
	 * With the first corner A at (0, 0) and the adjacent corner B at
	 * (size - 1, 0), a light at (x, y) satisfies
	 * dA = x + y and dB = (size - 1 - x) + y, so:
	 *
	 *   x = (dA - dB + (size - 1)) / 2
	 *   y = (dA + dB - (size - 1)) / 2
	 *
	 * The result is in an arbitrary orientation (it may be rotated or mirrored
	 * compared to the real grid).
	 *
	 * @param node - ID of the light to place.
	 * @returns The light's (x, y) position in the unoriented frame.
	 */
	function getCoordinatesForNode(node: number): Coordinate {
		return {
			x: (stepsFromFirstCorner[node] - stepsFromAdjacentCorner[node] + size - 1) / 2,
			y: (stepsFromFirstCorner[node] + stepsFromAdjacentCorner[node] - (size - 1)) / 2
		};
	}

	// Only these 4 coordinates are needed to give the answer to the challenge.
	return {
		1: getCoordinatesForNode(1),
		2: getCoordinatesForNode(2),
		3: getCoordinatesForNode(3),
		[targetNode]: getCoordinatesForNode(targetNode)
	};
}

/* -------------------------------------------------------------------------- */

function solver(input: string): string {
	const data = parseInput(input);
	const coordinates = mapNodesToCoordinates(data);

	for (const rawTransform of transformations) {
		const transformedNode = rawTransform(coordinates[1]);
		const transform = makeTransformWithDelta(
			rawTransform,
			destinations[0].x - transformedNode.x,
			destinations[0].y - transformedNode.y
		);

		if (!isEqual(transform(coordinates[2]), destinations[2])) continue;
		if (!isEqual(transform(coordinates[3]), destinations[3])) continue;

		const transformedTargetNode = transform(coordinates[targetNode]);

		return `${transformedTargetNode.x},${transformedTargetNode.y}`;
	}

	return '';
}

/* ========================================================================== */

export default {
	prompt: `Coordinate for light ${targetNode}`,
	solver
} satisfies Solution<string>;
