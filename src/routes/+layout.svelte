<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { revealAll, parallaxAll, refreshOnLoad, initGsap, ScrollTrigger } from '$lib/motion';
	import { page } from '$app/state';

	let { children } = $props();
	let main: HTMLElement;

	// Re-arm scroll animations whenever the route changes.
	$effect(() => {
		page.url.pathname;
		if (!main) return;
		initGsap();
		const cleanups = [revealAll(main), parallaxAll(main), refreshOnLoad(main)];
		const id = requestAnimationFrame(() => ScrollTrigger.refresh());
		return () => {
			cancelAnimationFrame(id);
			cleanups.forEach((fn) => fn());
		};
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#0E0E0E" />
</svelte:head>

<a
	href="#main"
	class="bg-lava text-volcanic eyebrow sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:px-5 focus:py-3"
>
	Skip to content
</a>

<Nav />

<main id="main" bind:this={main}>
	{@render children()}
</main>

<Footer />
