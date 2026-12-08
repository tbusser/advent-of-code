import { Graph } from '@helpers/graph.js';

/* ========================================================================== */

export type LightGraph = Graph<number>;

/* ========================================================================== */

export type Input = {
	cornerNodes: number[];
	graph: LightGraph;
	size: number;
	stepsToDiagonal: number;
};

/* -------------------------------------------------------------------------- */

export function parseInput(input: string): Input {
	const lines = input.split('\n');

	const instructions = lines.map(line => {
		const [source, rawDestinations] = line.split('-');
		const destinations = rawDestinations.split(',').map(Number);

		return [Number(source), ...destinations];
	});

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
		size,
		stepsToDiagonal
	};
}
