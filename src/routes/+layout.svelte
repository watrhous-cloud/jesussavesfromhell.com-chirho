<!-- For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16 -->
<script lang="ts">
	import '../app.css';
	import HeaderChirho from '$lib/components-chirho/HeaderChirho.svelte';
	import FooterChirho from '$lib/components-chirho/FooterChirho.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<title>Jesus Saves From Hell</title>
</svelte:head>

<div class="app-chirho">
	<HeaderChirho />
	<main class="main-chirho">
		{@render children()}
	</main>
	<FooterChirho />
</div>

<style>
	.app-chirho {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	.main-chirho {
		flex: 1;
	}
</style>
