export const ROOT_DROP_ID = 'root';

export interface DropTarget {
	parentId: string | null;
	slot: string;
}

export function encodeDropId(parentId: string | null, slot: string): string {
	if (parentId === null && slot === 'root') return ROOT_DROP_ID;
	return `slot:${parentId}:${slot}`;
}

export function decodeDropId(id: string): DropTarget | null {
	if (id === ROOT_DROP_ID) return { parentId: null, slot: 'root' };
	const match = /^slot:([^:]+):(.+)$/.exec(id);
	if (!match) return null;
	return { parentId: match[1], slot: match[2] };
}
