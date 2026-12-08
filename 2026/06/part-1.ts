import { type LightGraph, parseInput } from './helpers/parse-input.js';

/* ========================================================================== */

type StackItem = { node: number, steps: number };

/* ========================================================================== */

function findNodesOnDiagonalLine(cornerNode: number, graph: LightGraph, stepsToDiagonal: number): Set<number> {
	const visited = new Set<number>([cornerNode]);
	const queue = [{ node: cornerNode, steps: 0 }];
	const nodesOnDiagonal = new Set<number>();

	while (queue.length > 0) {
		const item = queue.shift() as StackItem;

		if (item.steps === stepsToDiagonal) {
			nodesOnDiagonal.add(item.node);
			continue;
		}

		for (const neighbor of (graph.getAdjacentNodes(item.node)?.keys() ?? [])) {
			if (visited.has(neighbor)) continue;
			visited.add(neighbor);
			queue.push({ node: neighbor, steps: item.steps + 1 });
		}
	}

	return nodesOnDiagonal;
}

/* -------------------------------------------------------------------------- */

function solver(input: string): number {
	const { cornerNodes, graph, stepsToDiagonal } = parseInput(input);
	const [firstCornerNode, ...otherCornersNodes] = cornerNodes;

	const firstDiagonal: Set<number> = findNodesOnDiagonalLine(firstCornerNode, graph, stepsToDiagonal);
	const adjacentCorner: number = firstDiagonal.has(otherCornersNodes[0])
		? otherCornersNodes[0]
		: otherCornersNodes[1];
	const perpendicularDiagonal: Set<number> = findNodesOnDiagonalLine(adjacentCorner, graph, stepsToDiagonal);

	const [center] = firstDiagonal.intersection(perpendicularDiagonal);

	return center;
}

/* ========================================================================== */

export default {
	prompt: 'ID of the light in the center of the grid',
	solver
} satisfies Solution;
