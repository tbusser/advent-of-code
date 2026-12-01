export type IdRecord = {
	count: number;
	id: string;
};

type CompareFunction = (a: IdRecord, b: IdRecord) => number;

/* ========================================================================== */

export function sortAscending(a: IdRecord, b: IdRecord): number {
	return a.count - b.count;
}

export function sortDescending(a: IdRecord, b: IdRecord): number {
	return b.count - a.count;
}

export function multiplyIds(ids: string[], compare: CompareFunction): number {
	const memo: IdRecord[] = [];

	/* -- Count how often an ID is in the input ----------------------------- */
	let currentId: string = ids.shift() as IdRecord['id'];
	let count: number = 1;

	for (const id of ids) {
		if (id !== currentId) {
			memo.push({ id: currentId, count });
			currentId = id;
			count = 0;
		}

		count++;
	}

	memo.push({ id: currentId, count });

	// Sort the ids in the desired order.
	const orderedMemo = memo.sort(compare);
	let result = 1;

	// Multiply the first 3 items to get the answer.
	for (let index = 0; index < 3; index++) {
		result *= Number(orderedMemo[index].id);
	}

	return result;
}
