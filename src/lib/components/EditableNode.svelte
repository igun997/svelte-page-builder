<script lang="ts">
	import type { BuilderConfig, BuilderNode } from '../types.js';
	import NodeRenderer from '../runtime/NodeRenderer.svelte';

	interface Props {
		node: BuilderNode;
		config: BuilderConfig;
		selected: boolean;
		onselect: (id: string) => void;
	}

	let { node, config, selected, onselect }: Props = $props();
	const definition = $derived(config.components[node.type]);
	const label = $derived(definition?.label ?? node.type);
	const hasSlots = $derived(Boolean(definition?.slots && Object.keys(definition.slots).length > 0));
</script>

<div
	class="spb-node"
	class:spb-node-selected={selected}
	role="group"
	aria-label={label}
	onclickcapture={() => onselect(node.id)}
>
	<span class="spb-node-tag">{label}</span>
	{#if hasSlots}
		<div class="spb-node-body">
			<NodeRenderer {node} {config} mode="edit" />
		</div>
	{:else}
		<div class="spb-node-body" inert>
			<NodeRenderer {node} {config} mode="edit" />
		</div>
	{/if}
</div>
