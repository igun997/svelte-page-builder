import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	resolve: {
		conditions: ['browser']
	},
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	],
	test: {
		projects: [
			{
				extends: true,
				test: {
					name: 'browser',
					environment: 'jsdom',
					setupFiles: ['./vitest.setup.ts'],
					include: ['src/**/*.test.ts', 'tests/**/*.test.ts'],
					exclude: ['src/**/*.ssr.test.ts']
				}
			},
			{
				extends: true,
				resolve: { conditions: ['node'] },
				test: {
					name: 'ssr',
					environment: 'node',
					include: ['src/**/*.ssr.test.ts']
				}
			}
		]
	}
});
