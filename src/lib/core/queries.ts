import type { BuilderConfig, BuilderDocument, BuilderNode, QueryData } from '../types.js';

/**
 * Walk the document and collect every query key referenced by a `query`-typed
 * field. Deduplicated and stable in first-seen order.
 */
export function collectQueryKeys(document: BuilderDocument, config: BuilderConfig): Set<string> {
	const keys = new Set<string>();

	const visit = (node: BuilderNode): void => {
		const definition = config.components[node.type];
		const fields = definition?.fields;
		if (fields) {
			for (const [name, field] of Object.entries(fields)) {
				if (field?.type !== 'query') continue;
				const value = node.props[name];
				if (typeof value === 'string' && value.length > 0) keys.add(value);
			}
		}
		if (node.slots) {
			for (const children of Object.values(node.slots)) children.forEach(visit);
		}
	};

	document.root.forEach(visit);
	return keys;
}

/**
 * Resolve the given query keys against the config's registered loaders. Runs the
 * loaders in parallel and captures per-key failures as `Error` values instead of
 * rejecting the whole batch, so one broken source never blocks the page.
 */
export async function resolveQueries(
	config: BuilderConfig,
	keys: Iterable<string>
): Promise<QueryData> {
	const queries = config.queries ?? {};
	const entries = await Promise.all(
		[...keys].map(async (key): Promise<[string, unknown]> => {
			const definition = queries[key];
			if (!definition) return [key, undefined];
			try {
				return [key, await definition.load()];
			} catch (error) {
				return [key, error instanceof Error ? error : new Error(String(error))];
			}
		})
	);
	return Object.fromEntries(entries);
}
