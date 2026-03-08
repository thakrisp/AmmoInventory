// eslint.config.js (flat config – no "extends")
// Same behavior as the original: ignores, eslint:recommended, @typescript-eslint/recommended,
// Svelte for *.svelte (processor), Prettier, plus languageOptions (env, ecmaVersion).
// Note: original settings['svelte5/typescript'] was for a different plugin; eslint-plugin-svelte loads TS itself.
import js from '@eslint/js';
import globals from 'globals';
import tsEslintRaw from '@typescript-eslint/eslint-plugin/use-at-your-own-risk/raw-plugin';
import sveltePlugin from 'eslint-plugin-svelte';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

export default [
	{
		ignores: [
			'node_modules',
			'.pnpm',
			'.svelte-kit',
			'build',
			'dist',
			'public',
			'*.log',
			'*.tsbuildinfo',
			'*.cjs',
			'*.mjs',
			'.env',
			'.env.*.local',
			'.vercel',
			'.netlify',
			'.vite'
		]
	},

	js.configs.recommended,

	...tsEslintRaw.flatConfigs['flat/recommended'],

	...sveltePlugin.configs['flat/recommended'],

	{
		// Same as original: browser + node + es2022 (flat config uses globals, not env)
		languageOptions: {
			parserOptions: { sourceType: 'module', ecmaVersion: 2022 },
			globals: { ...globals.browser, ...globals.node }
		}
	},

	eslintConfigPrettier
];
