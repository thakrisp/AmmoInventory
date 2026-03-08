import adapter from '@sveltejs/adapter-vercel';
//import adapter from '@sveltejs/adapter-auto';
//import adapter from '@sveltejs/adapter-static';
import { sveltePreprocess } from 'svelte-preprocess';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://github.com/sveltejs/svelte-preprocess
	// for more information about preprocessors
	kit: {
		adapter: adapter()
	},
	preprocess: [
		vitePreprocess(),
		sveltePreprocess({
			typescript: true
		})
	]
};

export default config;
