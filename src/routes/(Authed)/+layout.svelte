<script lang="ts">
	import Header from '$lib/header/Header.svelte';
	import { initializeUser } from '../../store/user';
	let { children } = $props();

	let hasLoaded = $state(false);
	$effect(() => {
		if (hasLoaded) return;
		hasLoaded = true;
		// initializeUser will subscribe to auth changes and fetch the Ammo doc
		initializeUser();
	});
</script>

<svelte:head>
	<title>Ammo Cache - Home</title>
</svelte:head>

<Header />
{@render children?.()}
