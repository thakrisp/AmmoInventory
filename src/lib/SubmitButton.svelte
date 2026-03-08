<script lang="ts">
	let { isDisabled = $bindable(false), pageStatus, onclick }: {
		isDisabled?: boolean;
		pageStatus: string;
		onclick?: (e: Event) => void;
	} = $props();
</script>

<div class="flex justify-end">
	<input
		disabled={isDisabled}
		type="submit"
		class="text-lg px-3 py-1 rounded-lg max-w-max bg-blue-500/50 hover:bg-blue-700/50 disabled:bg-gray-500 disabled:opacity-25"
		value={pageStatus}
		onclick={(e) => {
			e.preventDefault();
			onclick?.(e);
		}}
	/>
</div>
