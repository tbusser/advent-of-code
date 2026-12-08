type AdjacencyList<K> = Map<K, WeightMap<K>>;
export type WeightMap<K> = Map<K, number>;

/* ========================================================================== */

type GraphType = 'directed' | 'undirected';

/* ========================================================================== */


export class Graph<NodeType = string> {
	constructor(public readonly graphType: GraphType) {
		// Intentionally left empty.
	}

	/* ---------------------------------------------------------------------- */

	private adjacencyList: AdjacencyList<NodeType> = new Map();

	public get nodes(): NodeType[] {
		return [...this.adjacencyList.keys()];
	}

	/* ---------------------------------------------------------------------- */

	private createPath(source: NodeType, destination: NodeType, distance: number) {
		if (!this.adjacencyList.has(source)) {
			this.addNode(source);
		}

		const destinations = this.adjacencyList.get(source);
		destinations!.set(destination, distance);
	}

	/* ---------------------------------------------------------------------- */

	public addEdge(source: NodeType, destination: NodeType, distance: number) {
		this.createPath(source, destination, distance);
		if (this.graphType === 'undirected') {
			this.createPath(destination, source, distance);
		}
	}

	public addNode(id: NodeType) {
		this.adjacencyList.set(id, new Map());
	}

	public getAdjacentNodes(location: NodeType): WeightMap<NodeType> | undefined {
		return this.adjacencyList.get(location);
	}

	public log() {
		console.log(this.adjacencyList);
	}
}
