import type { BuilderProps, TextField } from '../types.js';

export const SPACING_KEYS = ['margin', 'padding', 'gap'] as const;

export type SpacingKey = (typeof SPACING_KEYS)[number];

export const spacingFields: Record<SpacingKey, TextField> = {
	margin: { type: 'text', label: 'Margin', placeholder: 'e.g. 1rem or 8px 12px' },
	padding: { type: 'text', label: 'Padding', placeholder: 'e.g. 1rem or 8px 12px' },
	gap: { type: 'text', label: 'Gap', placeholder: 'e.g. 8px' }
};

export function spacingStyle(props: BuilderProps): string {
	const parts: string[] = [];
	for (const key of SPACING_KEYS) {
		const value = props[key];
		if (typeof value === 'string' && value.trim().length > 0) parts.push(`${key}:${value}`);
	}
	return parts.join(';');
}
