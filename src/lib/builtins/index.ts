import type { ComponentDefinition } from '../types.js';
import Button from './Button.svelte';
import Columns from './Columns.svelte';
import Heading from './Heading.svelte';
import Image from './Image.svelte';
import Section from './Section.svelte';
import Text from './Text.svelte';

export const builtInComponents: Readonly<Record<string, ComponentDefinition>> = Object.freeze({
	Heading: {
		label: 'Heading',
		category: 'Typography',
		component: Heading,
		defaultProps: { text: 'New heading', level: 2 },
		fields: {
			text: { type: 'text', label: 'Text' },
			level: {
				type: 'select',
				label: 'Level',
				options: [1, 2, 3, 4, 5, 6].map((value) => ({ label: `H${value}`, value }))
			}
		}
	},
	Text: {
		label: 'Text',
		category: 'Typography',
		component: Text,
		defaultProps: { text: 'Start writing…' },
		fields: { text: { type: 'textarea', label: 'Text', rows: 4 } }
	},
	Button: {
		label: 'Button',
		category: 'Actions',
		component: Button,
		defaultProps: { text: 'Button', href: '#' },
		fields: {
			text: { type: 'text', label: 'Label' },
			href: { type: 'text', label: 'Link URL' }
		}
	},
	Image: {
		label: 'Image',
		category: 'Media',
		component: Image,
		defaultProps: { src: 'https://placehold.co/800x450', alt: 'Placeholder image' },
		fields: {
			src: { type: 'image', label: 'Image' },
			alt: { type: 'text', label: 'Alternative text' }
		}
	},
	Section: {
		label: 'Section',
		category: 'Layout',
		component: Section,
		defaultProps: { tone: 'light' },
		fields: {
			tone: {
				type: 'select',
				label: 'Tone',
				options: [
					{ label: 'Light', value: 'light' },
					{ label: 'Dark', value: 'dark' }
				]
			},
			background: { type: 'color', label: 'Background color' },
			backgroundImage: { type: 'image', label: 'Background image' }
		},
		slots: { content: { label: 'Content' } }
	},
	Columns: {
		label: 'Columns',
		category: 'Layout',
		component: Columns,
		defaultProps: { columns: 2 },
		fields: {
			columns: {
				type: 'radio',
				label: 'Columns',
				options: [
					{ label: 'Two', value: 2 },
					{ label: 'Three', value: 3 }
				]
			},
			background: { type: 'color', label: 'Background color' }
		},
		slots: { column1: {}, column2: {}, column3: {} }
	}
});
