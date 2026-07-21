import type { BuilderDocument } from '../types.js';

function snapshot(document: BuilderDocument): BuilderDocument {
	return structuredClone(document);
}

function equals(left: BuilderDocument, right: BuilderDocument): boolean {
	return JSON.stringify(left) === JSON.stringify(right);
}

export class HistoryManager {
	#entries: BuilderDocument[];
	#cursor = 0;
	#limit: number;

	constructor(initial: BuilderDocument, limit = 100) {
		this.#entries = [snapshot(initial)];
		this.#limit = Math.max(1, limit);
	}

	get entries(): readonly BuilderDocument[] {
		return this.#entries.map(snapshot);
	}

	get current(): BuilderDocument {
		return snapshot(this.#entries[this.#cursor]);
	}

	get canUndo(): boolean {
		return this.#cursor > 0;
	}

	get canRedo(): boolean {
		return this.#cursor < this.#entries.length - 1;
	}

	commit(document: BuilderDocument): boolean {
		if (equals(this.#entries[this.#cursor], document)) return false;
		const next = [...this.#entries.slice(0, this.#cursor + 1), snapshot(document)];
		if (next.length > this.#limit) next.splice(0, next.length - this.#limit);
		this.#entries = next;
		this.#cursor = next.length - 1;
		return true;
	}

	replaceCurrent(document: BuilderDocument): boolean {
		if (equals(this.#entries[this.#cursor], document)) return false;
		const next = [...this.#entries];
		next[this.#cursor] = snapshot(document);
		this.#entries = next;
		return true;
	}

	undo(): BuilderDocument | null {
		if (!this.canUndo) return null;
		this.#cursor -= 1;
		return this.current;
	}

	redo(): BuilderDocument | null {
		if (!this.canRedo) return null;
		this.#cursor += 1;
		return this.current;
	}
}
