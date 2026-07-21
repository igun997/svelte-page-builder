<script lang="ts">
	import {
		PageBuilder,
		PageRenderer,
		collectQueryKeys,
		resolveQueries,
		type BuilderDocument,
		type QueryData,
		type SavePayload
	} from 'svelte-page-builder';
	import { landingConfig, landingDocument } from './lib/landing.js';

	// CSR: the whole lifecycle runs in the browser. Persist to localStorage as a
	// stand-in for a real backend — the package itself stays stateless.
	const STORAGE_KEY = 'spb-example-csr';
	const initial: BuilderDocument = (() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			return raw ? (JSON.parse(raw) as BuilderDocument) : landingDocument;
		} catch {
			return landingDocument;
		}
	})();

	let document = $state<BuilderDocument>(initial);
	let data = $state<QueryData>({});
	let status = $state<string>('');

	$effect(() => {
		const keys = collectQueryKeys(document, landingConfig);
		let cancelled = false;
		resolveQueries(landingConfig, keys).then((resolved) => {
			if (!cancelled) data = resolved;
		});
		return () => {
			cancelled = true;
		};
	});

	function onsave(payload: SavePayload) {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(payload.document));
		status = `Saved (${payload.status}), ${payload.warnings.length} warning(s).`;
	}
</script>

<main style="max-width: 72rem; margin: 0 auto; padding: 1.5rem; display: grid; gap: 1.5rem;">
	<h1>CSR editor</h1>
	<div style="height: 40rem;">
		<PageBuilder
			config={landingConfig}
			value={document}
			{data}
			title="Landing page"
			onchange={(next) => (document = next)}
			{onsave}
		/>
	</div>
	{#if status}<p role="status">{status}</p>{/if}
	<section>
		<h2>Runtime preview</h2>
		<PageRenderer config={landingConfig} {document} {data} />
	</section>
</main>
