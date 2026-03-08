<script lang="ts">
	import type { UserAmmo } from '../types';
	import ErrorMessage from './ErrorMessage.svelte';
	import { addOrUpdateAmmo, removeAmmo } from '../store/user';

	let {
		open = $bindable(),
		ammo,
		onClose,
		isNew = false
	}: {
		open: boolean;
		ammo: UserAmmo;
		onClose: () => void;
		isNew?: boolean;
	} = $props();

	let dialog: HTMLDialogElement | undefined = $state();
	let ammoUUID = $derived(ammo.ammoUUID);
	let name = $derived(ammo.name);
	let count = $derived(ammo.count);
	let type = $derived(ammo.type);
	let grain = $derived(ammo.grain);
	let restockNumber = $derived(ammo.restockNumber ?? 100);

	$effect(() => {
		if (open) {
			dialog?.showModal();
		} else {
			dialog?.close();
		}
	});

	let saving = $state(false);

	let restockAmounts: number[] = [10, 20, 50, 100, 500, 1000];
	let quantityModeAdd = $state(true);
	let customQuantity = $state(0);

	let errorMessage = $state('');

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') dialog?.close();
	}

	function validateForm() {
		return name !== '' && count > 0 && type !== '' && grain !== '';
	}

	$effect(() => {
		if (import.meta.env.DEV && name === '') {
			name = 'Test111';
			count = 111;
			type = '1111';
			grain = 112;
		}
	});

	function deleteData() {
		removeAmmo(ammoUUID);
		// closing the dialog is handled in onclose handler below
	}

	function addAmmo(quantity: number) {
		if (quantityModeAdd) {
			count += quantity;
		} else {
			count -= quantity;
		}
	}

	async function saveData() {
		saving = true;
		if (validateForm()) {
			const payload: UserAmmo = {
				ammoUUID,
				name,
				count,
				restockNumber,
				type,
				grain: grain.toString()
			};
			await addOrUpdateAmmo(payload);
			// persistence complete, now close dialog
			saving = false;
			open = false;
			onClose();
		} else {
			errorMessage = 'form isnt filled out completely';
		}
	}

	// fetchData is no longer needed; global store keeps the current list
</script>

<svelte:window onkeydown={handleKeydown} />

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<dialog
	id="ammo-form-dialog"
	class="modal"
	bind:this={dialog}
	onclose={() => {
		open = false;
		onClose();
	}}
	onclick={(e) => {
		if (e.target === dialog) dialog?.close();
	}}
>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="modal-box" onclick={(e) => e.stopPropagation()}>
		<form method="dialog">
			<button
				type="button"
				class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
				onclick={() => dialog?.close()}
			>
				✕
			</button>
		</form>
		<div class="form-control space-y-5">
			{#if errorMessage !== ''}
				<ErrorMessage bind:errorMessage />
			{/if}

			<label class="form-control w-full max-w-lg">
				<div class="label">
					<span class="label-text">Name</span>
				</div>
				<input
					type="text"
					placeholder="name"
					bind:value={name}
					class="input input-bordered text-white"
				/>
			</label>

			<div class="flex flex-col md:flex-row">
				<label class="form-control w-1/2 max-w-lg pr-2">
					<div class="label">
						<span class="label-text">Count</span>
					</div>
					<input
						type="number"
						placeholder="99"
						bind:value={count}
						class="input input-bordered text-white"
					/>
				</label>
				<label class="form-control w-1/2 max-w-lg">
					<div class="label">
						<span class="label-text">Restock number</span>
					</div>
					<input
						type="number"
						placeholder="1000"
						bind:value={restockNumber}
						class="input input-bordered text-white"
					/>
				</label>
			</div>

			<div class="collapse collapse-plus border border-base-300 bg-base-100 rounded-box">
				<input type="checkbox" />
				<div class="collapse-title font-medium">Add/Remove Ammo</div>
				<div class="collapse-content">
					<div class="flex flex-col">
						<div class="btn-group justify-center mb-2">
							<button
								type="button"
								onclick={() => (quantityModeAdd = true)}
								class="btn {quantityModeAdd ? 'bg-green-400 text-gray-700 hover:bg-green-600' : ''}"
							>
								Add
							</button>
							<button
								type="button"
								onclick={() => (quantityModeAdd = false)}
								class="btn {!quantityModeAdd ? ' btn-error' : ''}"
							>
								Remove
							</button>
						</div>
						<div class="grid grid-cols-3 gap-3">
							{#each restockAmounts as quantity}
								<button type="button" class="btn" onclick={() => addAmmo(quantity)}>
									{quantityModeAdd ? '+' : '-'}{quantity}
								</button>
							{/each}
						</div>
						<div class="divider">Or</div>
						<div class="input-group justify-center">
							<input
								type="number"
								bind:value={customQuantity}
								placeholder="1000"
								class="input input-bordered"
							/>
							<button
								type="button"
								class="btn btn-square w-fit px-2 {quantityModeAdd
									? 'bg-green-400 text-gray-700 hover:bg-green-600'
									: 'btn-error'}"
								onclick={() => addAmmo(customQuantity)}
							>
								{quantityModeAdd ? 'Add' : 'Remove'}
							</button>
						</div>
					</div>
				</div>
			</div>

			<label class="form-control w-full max-w-lg">
				<div class="label">
					<span class="label-text">type</span>
				</div>
				<input
					type="text"
					placeholder="bird shot"
					bind:value={type}
					class="input input-bordered text-white"
				/>
			</label>
			<label class="form-control w-full max-w-lg">
				<div class="label">
					<span class="label-text">Grain</span>
				</div>
				<input
					type="text"
					placeholder="111"
					bind:value={grain}
					class="input input-bordered text-white"
				/>
			</label>
		</div>
		<div class="flex justify-between my-2">
			{#if !isNew}
				<button type="button" class="btn btn-error" onclick={deleteData}>Delete</button>
			{:else}
				<span></span>
			{/if}
			<button type="button" class="btn" onclick={saveData}>
				Save
				{#if saving}
					<span class="loading loading-spinner loading-xs"></span>
				{/if}
			</button>
		</div>
	</div>
</dialog>

<style>
	label {
		font-weight: 600;
	}

	input::-webkit-outer-spin-button,
	input::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}

	input[type='number'] {
		-moz-appearance: textfield;
	}
</style>
