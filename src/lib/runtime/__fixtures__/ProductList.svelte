<script lang="ts">
	import type { BuilderRenderContext } from '../../types.js';
	let { builder }: { builder?: BuilderRenderContext } = $props();
	const items = $derived(Array.isArray(builder?.data) ? (builder.data as string[]) : []);
</script>

<ul>
	{#each items as item (item)}<li>{item}</li>{/each}
</ul>
