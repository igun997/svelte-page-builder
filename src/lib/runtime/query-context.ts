import { getContext, setContext } from 'svelte';
import type { QueryData } from '../types.js';

const queryDataKey = Symbol('svelte-page-builder.query-data');

export function setQueryData(getData: () => QueryData): void {
	setContext(queryDataKey, getData);
}

export function getQueryData(): QueryData {
	const getData = getContext<() => QueryData>(queryDataKey);
	return getData ? getData() : {};
}
