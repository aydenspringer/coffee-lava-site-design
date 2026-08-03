<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		eyebrow,
		title,
		lead = undefined,
		image,
		alt = '',
		children = undefined
	}: {
		eyebrow: string;
		title: string;
		lead?: string;
		image: string;
		alt?: string;
		children?: Snippet;
	} = $props();
</script>

<section
	data-parallax-scope
	class="grain bg-volcanic relative isolate flex min-h-[68svh] items-end overflow-hidden pt-40 pb-16 sm:min-h-[74svh] sm:pt-48 sm:pb-20"
>
	<div class="absolute inset-0 -z-30">
		<img
			src={image}
			{alt}
			class="h-full w-full scale-115 object-cover opacity-60"
			data-parallax="0.14"
			fetchpriority="high"
		/>
	</div>
	<div
		class="from-volcanic via-volcanic/70 to-volcanic/92 absolute inset-0 -z-20 bg-gradient-to-b"
	></div>
	<div
		class="from-volcanic via-volcanic/45 absolute inset-0 -z-20 bg-gradient-to-r to-transparent"
	></div>
	<div
		class="topo pointer-events-none absolute -top-1/4 left-1/2 -z-10 h-[160%] w-[140%] -translate-x-1/2 opacity-[0.12]"
	></div>

	<div class="shell relative">
		<p class="eyebrow text-lava mb-6">{eyebrow}</p>
		<h1 class="font-wider text-display text-ivory max-w-[18ch] text-balance">{title}</h1>
		{#if lead}
			<p class="text-ivory/80 text-lead mt-7 max-w-[44ch] text-pretty">{lead}</p>
		{/if}
		{#if children}
			<div class="mt-10">{@render children()}</div>
		{/if}
	</div>
</section>
