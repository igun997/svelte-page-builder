<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { BuilderConfig, BuilderDocument, BuilderNode, QueryData } from '../types.js';
	import NodeRenderer from './NodeRenderer.svelte';
	import { setQueryData } from './query-context.js';

	interface Props {
		config: BuilderConfig;
		document: BuilderDocument;
		/** Resolved query data keyed by query name. See resolveQueries. */
		data?: QueryData;
		fallback?: Snippet<[BuilderNode]>;
		class?: string;
	}

	let { config, document, data = {}, fallback, class: className }: Props = $props();
	setQueryData(() => data);
</script>

<div class={className} data-builder-renderer>
	{#each document.root as node (node.id)}
		<NodeRenderer {node} {config} {fallback} />
	{/each}
</div>
