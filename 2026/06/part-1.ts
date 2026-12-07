import { type Input, parseInput } from './helpers/parse-input.js';

import { Graph } from '@helpers/graph.js';

/* ========================================================================== */

type LightGraph = Graph<number>;

type GraphWithMetadata = {
	cornerNodes: number[];
	graph: LightGraph;
	stepsToDiagonal: number;
};

type StackItem = { node: number, steps: number };

/* ========================================================================== */

function constructGraphWithMetadata(instructions: Input[]): GraphWithMetadata {
	const graph = new Graph<number>('undirected');

	for (const instruction of instructions) {
		for (let index: number = 1; index < instruction.length; index++) {
			graph.addEdge(instruction[0], instruction[index], 0);
		}
	}

	const cornerNodes = graph.nodes.filter(node => (graph.getAdjacentNodes(node)?.size ?? 0) === 2);
	const size = Math.sqrt(graph.nodes.length);
	const stepsToDiagonal = 2 * (size - 1) / 2;

	return {
		cornerNodes,
		graph,
		stepsToDiagonal
	};
}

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
	const { cornerNodes, graph, stepsToDiagonal } = constructGraphWithMetadata(parseInput(input));
	const [firstCornerNode, ...otherCornersNodes] = cornerNodes;

	const firstDiagonal: Set<number> = findNodesOnDiagonalLine(firstCornerNode, graph, stepsToDiagonal);
	for (const cornerNode of otherCornersNodes) {
		const diagonal = findNodesOnDiagonalLine(cornerNode, graph, stepsToDiagonal);

		// The intersection is unchanged for the diagonally opposite corner;
		// for an adjacent corner, it contains only the center node.
		const intersection = firstDiagonal.intersection(diagonal);
		if (intersection.size === 1) {
			const [center] = intersection;

			return center;
		}
	}

	return -1;
}

/* ========================================================================== */

export default {
	prompt: 'ID of the light in the center of the grid',
	solver
} satisfies Solution;
