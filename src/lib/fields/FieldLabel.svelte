<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		label?: string;
		description?: string;
		children: Snippet;
	}

	let { id, label, description, children }: Props = $props();
</script>

<div class="spb-field">
	{#if label}<label for={id}>{label}</label>{/if}
	{@render children()}
	{#if description}<p id={`${id}-description`}>{description}</p>{/if}
</div>
