<script lang="ts">
	import type { BuilderRenderContext } from '../../types.js';

	let { builder }: { builder: BuilderRenderContext } = $props();
	const Slot = $derived(builder.Slot);
</script>

<section data-testid="container">
	<Slot name="content" />
</section>
