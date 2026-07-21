import { getContext, setContext } from 'svelte';
import type { EditorController } from './controller.svelte.js';

export interface EditorContext {
	readonly editor: EditorController;
	insertInto: (parentId: string | null, slot: string, type: string) => void;
}

const editorContextKey = Symbol('svelte-page-builder.editor-context');

export function setEditorContext(context: EditorContext): void {
	setContext(editorContextKey, context);
}

export function getEditorContext(): EditorContext | null {
	return getContext<EditorContext>(editorContextKey) ?? null;
}
