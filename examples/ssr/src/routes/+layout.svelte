<script lang="ts">
	import 'svelte-page-builder/styles.css';
	let { children } = $props();
</script>

{@render children()}
