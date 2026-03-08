<script lang="ts">
	import '../../../app.css';
	let { children } = $props();
</script>

<svelte:head>
	<title>Ammo Cache - Login</title>
</svelte:head>

<div class="login text-slate-900">
	{@render children?.()}
</div>

<style>
</style>
