<script lang="ts">
	import '../app.css';
	import { auth } from '../firebase';
	import { onAuthStateChanged } from 'firebase/auth';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';

	let { children } = $props();

	let authState = $state<'loading' | import('firebase/auth').User | null>('loading');

	$effect(() => {
		// we still need the auth state for routing, but user details and data
		// are managed in the store initialization called from the (Authed) layout.
		const unsubscribe = onAuthStateChanged(auth, (user) => {
			authState = user;
			if (user) {
				// nothing further here, initializeUser() in the child layout will
				// update the shared store with profile and ammo information
			}
		});
		return () => unsubscribe();
	});

	$effect(() => {
		if (authState === 'loading') return;
		const path = $page.url.pathname;
		if (authState === null) {
			if (path !== '/login') goto('/login');
		} else {
			if (path === '/login') goto('/');
		}
	});
</script>

{#if authState === 'loading'}
	<main class="flex min-h-screen items-center justify-center">
		<span class="loading loading-spinner loading-lg"></span>
	</main>
{:else}
	<main>
		{@render children?.()}
	</main>
{/if}

<style>
</style>
