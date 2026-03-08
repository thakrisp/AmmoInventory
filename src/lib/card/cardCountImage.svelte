<script lang="ts">
	import type { UserAmmo } from '../../types';
	import AmmoFormDialog from '$lib/AmmoFormDialog.svelte';
	import { restockNumber } from '../../store/user';

	let { ammo }: { ammo: UserAmmo } = $props();

	let ammoWithRestock = $derived({
		...ammo,
		restockNumber: ammo.restockNumber ?? $restockNumber
	});

	let goodCard = 'bg-slate-300 hover:bg-slate-400 hover:shadow-slate-400/50';
	let warnCard = 'bg-yellow-200 hover:bg-yellow-300 hover:shadow-yellow-300/50';
	let panicCard = 'bg-red-300 hover:bg-red-400 hover:shadow-red-400/50';

	let ammoStockState = $derived(
		ammoWithRestock.count <= ammoWithRestock.restockNumber
			? panicCard
			: ammoWithRestock.count < ammoWithRestock.restockNumber * 1.333
				? warnCard
				: goodCard
	);

	let open = $state(false);

	//src="https://images.unsplash.com/photo-1581956258836-259a7cdd68eb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80"
</script>

<AmmoFormDialog bind:open ammo={ammoWithRestock} onClose={() => (open = false)} />

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div onclick={() => (open = true)} class={`${ammoStockState} rounded-md`}>
	<div class="relative justify-center items-center border-black">
		<img
			src="https://images.unsplash.com/photo-1545270812-b631d7f05548?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1026&q=80"
			alt=""
			srcset=""
			class="rounded-t-md w-full h-36 lg:h-auto"
		/>
		<div class="absolute z-10 inset-1 flex items-end justify-center pb-1 lg:pb-3">
			<div class="text-4xl md:text-4xl xl:text-5xl font-serif text-gray-200 flex items-end">
				<div class="font-semibold">{ammo.count}/</div>
				<div
					style="text-base {ammoStockState === 'good'
						? 'text-white'
						: ammoStockState === 'warn'
							? 'text-yellow-200'
							: 'text-red-300'}"
				>
					{ammoWithRestock.restockNumber}
				</div>
			</div>
		</div>
	</div>
	<div class="flex flex-row items-baseline justify-between p-2 text-slate-900">
		<div class="w-full items-baseline">
			<div class="font-semibold text-lg flex flex-wrap">
				{ammo.name}
			</div>
			<div class="text-sm font-extralight pr-1 truncate">
				Grain:
				<span class="font-semibold">{ammo.grain}</span>
			</div>
			<div class="text-sm font-extralight">
				Type: <span class="font-semibold">{ammo.type}</span>
			</div>
		</div>
	</div>
</div>
