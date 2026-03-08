<script lang="ts">
	import AmmoFormDialog from '$lib/AmmoFormDialog.svelte';
	import {generate} from 'short-uuid';
	import type { UserAmmo } from '../../types';
	import { restockNumber } from '../../store/user';

	let open = $state(false);
	let ammoUUID = generate();

	let ammo: UserAmmo = $derived({
		ammoUUID,
		name: '',
		count: 0,
		type: '',
		grain: '',
		restockNumber: $restockNumber
	});
</script>

<AmmoFormDialog
	bind:open
	{ammo}
	onClose={() => (open = false)}
	isNew={true}
/>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<label for="my-modal" class="flex items-stretch">
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		onclick={() => (open = true)}
		class="bg-gray-200/75 w-full flex flex-col justify-center items-center outline-dashed outline-1 outline-black/50 rounded-md hover:bg-slate-200 hover:outline hover:scale-110 hover:shadow-lg hover:shadow-slate-400/50 lg:hover:scale-105"
	>
		<img src="accuracy.png" alt="w-14 h-14" />
		<div class="text-xl text-black">add new ammo</div>
	</div>
</label>
