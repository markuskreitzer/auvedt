import adapter from '@sveltejs/adapter-netlify';
import { sveltekit } from '@sveltejs/kit/vite';
import preprocess from 'svelte-preprocess';
import type { UserConfig } from 'vite';

const config: UserConfig = {
	plugins: [sveltekit({ alias: { '$lib': 'src/lib' }, adapter: adapter(), preprocess: preprocess() })]
};

export default config;
