import { mount } from 'svelte';
import 'svelte-page-builder/styles.css';
import App from './App.svelte';

mount(App, { target: document.getElementById('app')! });
