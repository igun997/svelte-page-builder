<script lang="ts">
	import type { CustomFieldProps } from '../../types.js';

	let { value, onchange }: CustomFieldProps<string> = $props();
</script>

<button type="button" onclick={() => onchange(`${value}-next`)}>Set icon</button>
