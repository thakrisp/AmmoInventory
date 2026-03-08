<script lang="ts">
	import Login from '$lib/login/Login.svelte';
	import SignUp from '$lib/login/SignUp.svelte';
	import ForgotPassword from '$lib/login/ForgotPassword.svelte';

	type pageStatusValue = 'Login' | 'SignUp' | 'Reset';

	let pageStatus: pageStatusValue = $state('Login');
</script>

<svelte:head>
	<title>{pageStatus === 'Reset' ? 'Reset Password' : pageStatus}</title>
	<meta name="description" content="login" />
</svelte:head>

<div>
	<div class="flex justify-center h-screen">
		<div class="w-4/5 md:w-1/3 2xl:w-1/5 flex flex-col justify-center">
			<div class="bg-blue-200 py-5 rounded-lg px-5 shadow-lg shadow-blue-400/25">
				<div class="flex flex-row justify-center space-x-5">
					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<!-- svelte-ignore a11y_no_static_element_interactions -->
					<div
						class="{pageStatus === 'Login'
							? 'underline decoration-gray-400'
							: ''} text-center text-xl"
						onclick={() => {
							pageStatus = 'Login';
						}}
					>
						Login
					</div>

					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<!-- svelte-ignore a11y_no_static_element_interactions -->
					<div
						class="{pageStatus === 'SignUp'
							? 'underline decoration-gray-400'
							: ''} text-center text-xl"
						onclick={() => {
							pageStatus = 'SignUp';
						}}
					>
						SignUp
					</div>
				</div>
				{#if pageStatus === 'Reset'}
					<ForgotPassword bind:pageStatus />
				{:else if pageStatus === 'SignUp'}
					<SignUp />
				{:else}
					<Login bind:pageStatus />
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
</style>
