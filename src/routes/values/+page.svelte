<script lang="ts">
	import { values, brand } from '$lib/content';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Marquee from '$lib/components/Marquee.svelte';
	import Pillars from '$lib/components/Pillars.svelte';
	import ClosedLoop from '$lib/components/ClosedLoop.svelte';
	import Button from '$lib/components/Button.svelte';
	import Icon from '$lib/components/Icon.svelte';

	/** What Coffee Lava is — set against what it explicitly is not. */
	const contrasts = [
		{
			not: 'A charity model',
			is: 'A trade model',
			body: 'Nobody is being helped. The farm is being paid properly.'
		},
		{
			not: 'Extraction dressed as ethics',
			is: 'A shorter chain',
			body: 'Fewer hands between tree and cup. That’s the whole mechanism.'
		},
		{
			not: 'A Bitcoin campaign',
			is: 'Bitcoin as plumbing',
			body: 'Berlín traded this way before we arrived. We use the rails that were there.'
		},
		{
			not: 'A specialty coffee trend',
			is: 'One farm, on repeat',
			body: 'No rotating origins. One long relationship with one family.'
		}
	];
</script>

<svelte:head>
	<title>Values — Coffee Lava</title>
	<meta
		name="description"
		content="Single-source, Bitcoin-powered, community-built. Why Coffee Lava sources from one farm in Berlín, El Salvador, and how the closed loop from soil to community actually works."
	/>
</svelte:head>

<PageHeader
	eyebrow={values.eyebrow}
	title={values.title}
	lead={values.lead}
	image="/img/soil.jpg"
	alt="A handful of mineral-rich volcanic soil from the farm"
>
	<p class="eyebrow text-lava">{brand.formula}</p>
</PageHeader>

<Marquee
	items={['Single-source', 'Bitcoin-powered', 'Community-built']}
	tone="lava"
	speed={24}
	icon="bitcoin"
/>

<!-- ══ The three commitments ════════════════════════════════════════════ -->
<section class="bg-volcanic py-20 sm:py-28">
	<div class="shell space-y-6 lg:space-y-8">
		{#each values.blocks as block, i (block.num)}
			<article
				data-reveal
				class="reveal group card-dark grid overflow-hidden rounded-[26px] lg:grid-cols-2"
			>
				<div
					class="relative aspect-[16/11] overflow-hidden lg:aspect-[5/4] {i % 2 === 1
						? 'lg:order-2'
						: ''}"
				>
					<img
						src={block.image}
						alt={block.alt}
						class="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
						loading="lazy"
					/>
					<div class="from-volcanic/45 absolute inset-0 bg-gradient-to-t to-transparent"></div>
				</div>

				<div class="flex flex-col justify-center gap-6 p-8 sm:p-12 lg:p-14">
					<div class="flex items-center gap-5">
						<span class="font-wider text-lava text-[2.5rem] leading-none">{block.num}</span>
						<span class="bg-ivory/15 h-px flex-1"></span>
					</div>
					<h2 class="font-wide text-ivory text-[clamp(1.4rem,2.6vw,2.15rem)] leading-tight text-balance">
						{block.title}
					</h2>
					<p class="text-ash-200 text-lead text-pretty">{block.body}</p>
				</div>
			</article>
		{/each}
	</div>
</section>

<Pillars />

<ClosedLoop />

<!-- ══ What this is / isn't ═════════════════════════════════════════════ -->
<section class="bg-volcanic border-ivory/10 border-t py-24 sm:py-32">
	<div class="shell">
		<div class="mb-14 max-w-2xl sm:mb-20">
			<p data-reveal class="reveal eyebrow text-lava mb-5">Plain terms</p>
			<h2 data-reveal class="reveal font-wider text-display text-ivory text-balance">
				What this is, and what it isn’t
			</h2>
		</div>

		<div data-reveal-group class="grid gap-px bg-ivory/10 overflow-hidden rounded-[26px] sm:grid-cols-2">
			{#each contrasts as row (row.not)}
				<div data-reveal class="bg-volcanic flex flex-col gap-5 p-8 sm:p-10">
					<p class="text-ash flex items-center gap-3 text-sm line-through decoration-lava/70">
						{row.not}
					</p>
					<h3 class="font-wide text-ivory flex items-start gap-3 text-[clamp(1.15rem,1.9vw,1.5rem)] leading-tight">
						<span class="text-lava mt-1 shrink-0"><Icon name="arrow" size={18} stroke={2.2} /></span>
						{row.is}
					</h3>
					<p class="text-ash-200 leading-relaxed text-pretty">{row.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ══ Closing ══════════════════════════════════════════════════════════ -->
<section class="bg-ivory text-volcanic py-24 sm:py-32">
	<div class="shell max-w-4xl text-center">
		<span
			data-reveal
			class="reveal border-lava/30 text-lava mx-auto mb-8 grid h-14 w-14 place-items-center rounded-full border"
		>
			<Icon name="bitcoin" size={26} stroke={1.5} />
		</span>
		<h2
			data-reveal
			class="reveal font-wide text-volcanic text-[clamp(1.35rem,2.9vw,2.4rem)] leading-[1.12] text-balance"
		>
			{values.closing}
		</h2>
		<div data-reveal class="reveal mt-10 flex justify-center">
			<Button href="/products" variant="dark">Shop coffee</Button>
		</div>
	</div>
</section>
