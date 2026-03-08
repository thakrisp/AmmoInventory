<script lang="ts">
	import AddCard from '$lib/addCard/addCard.svelte';
	import CardCountImage from '$lib/card/cardCountImage.svelte';
	import { userData, loadingState } from '../../store/user';

	let innerWidth = $state(0);

	let dropDownSelected = $state('All ammos');

	let filteredData = $derived(
		dropDownSelected === 'All ammos'
			? $userData
			: $userData.filter((e) => e.name === dropDownSelected)
	);
	let optionsDropDown = $derived([...new Set($userData.map((i) => i.name))]);
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="Ammo cache" />
</svelte:head>

<svelte:window bind:innerWidth />

<div class="flex flex-col">
	<div class="flex justify-center md:justify-end mr-5">
		<select class="select select-primary w-full max-w-xs" bind:value={dropDownSelected}>
			<option>All ammos</option>
			{#each optionsDropDown as ammoOptions}
				<option value={ammoOptions}>{ammoOptions}</option>
			{/each}
		</select>
	</div>
	<div class="w-full flex justify-center my-5">
		<div class="w-10/12 lg:w-11/12 2xl:w-8/12">
			<div class="grid grid-cols-2 md:grid-cols-4 gap-3 xl:grid-cols-5 xl:gap-7">
				{#if $loadingState}
					<p>Loading...</p>
				{:else}
					{#each Object.values(filteredData) as ammo (ammo.ammoUUID)}
						<CardCountImage {ammo} />
					{/each}
					<AddCard />
				{/if}
			</div>
		</div>
	</div>
</div>
