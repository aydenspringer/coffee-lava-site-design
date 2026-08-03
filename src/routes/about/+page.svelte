<script lang="ts">
	import { about, origin, brand } from '$lib/content';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Marquee from '$lib/components/Marquee.svelte';
	import Stats from '$lib/components/Stats.svelte';
	import Button from '$lib/components/Button.svelte';
	import Icon from '$lib/components/Icon.svelte';

	const timeline = [
		{
			year: 'The search',
			title: 'Something honest',
			body: 'A farm we could name and a chain short enough to hold in your head.',
			image: '/img/canopy.jpg',
			alt: 'Shade canopy over the coffee rows above Berlín'
		},
		{
			year: 'Berlín',
			title: 'A mountain town in Usulután',
			body: 'Volcanic soil, cool air, and generations of coffee families. Already trading in Bitcoin.',
			image: '/img/berlin-sign.jpg',
			alt: 'The Berlín town sign in El Salvador'
		},
		{
			year: 'The farm',
			title: 'Bourbon and Pacamara',
			body: 'Shade-grown, selectively picked, sun-dried natural. Too good to blend.',
			image: '/img/farmer.jpg',
			alt: 'Walking the rows with the farmer during harvest'
		},
		{
			year: 'The bridge',
			title: 'Coffee out, value back',
			body: 'Bitcoin settlement keeps what the coffee earns near the ground it came from.',
			image: '/img/bitcoin-country.jpg',
			alt: 'Welcome to Bitcoin Country sign on arrival in El Salvador'
		}
	];
</script>

<svelte:head>
	<title>About — Coffee Lava</title>
	<meta
		name="description"
		content="Coffee Lava was built by two things: single-farm coffee from the volcanic highlands of Berlín, El Salvador, and a Bitcoin-based trade model that keeps more value at origin."
	/>
</svelte:head>

<PageHeader
	eyebrow={about.eyebrow}
	title="Coffee that begins with one place"
	lead="One family farm in the volcanic highlands of Berlín — and a trade model built so the value stays there."
	image="/img/highlands.jpg"
	alt="The volcanic highlands above Berlín, El Salvador"
>
	<div class="flex flex-wrap gap-3">
		<Button href="/products">Shop the roasts</Button>
		<Button href="/values" variant="ghost" badge={false}>Our values</Button>
	</div>
</PageHeader>

<Marquee items={['One farm', 'One family', 'One highland', 'No blends', 'No filler']} tone="lava" />

<!-- ══ Two foundations ══════════════════════════════════════════════════ -->
<section class="bg-ivory text-volcanic py-24 sm:py-32">
	<div class="shell">
		<div class="mb-14 max-w-3xl sm:mb-20">
			<p data-reveal class="reveal eyebrow text-lava mb-5">The premise</p>
			<h2 data-reveal class="reveal font-wider text-display text-volcanic text-balance">
				{about.title}
			</h2>
			<p data-reveal class="reveal text-earth/80 text-lead mt-6 text-pretty">{about.lead}</p>
		</div>

		<div data-reveal-group class="grid gap-12 lg:grid-cols-2 lg:gap-16">
			{#each about.columns as col (col.num)}
				<article data-reveal class="border-volcanic/15 flex flex-col border-t pt-8">
					<div class="mb-6 flex items-baseline gap-5">
						<span class="font-wider text-lava text-[2.5rem] leading-none">{col.num}</span>
						<h3 class="font-wide text-volcanic text-[clamp(1.3rem,2.1vw,1.85rem)] leading-tight">
							{col.title}
						</h3>
					</div>
					<p class="text-earth/85 text-lead text-pretty">{col.body}</p>
				</article>
			{/each}
		</div>

		<div data-reveal-group class="mt-16 grid gap-6 sm:mt-20 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
			<div data-reveal class="relative aspect-[16/10] overflow-hidden rounded-[26px]">
				<img
					src="/img/lifestyle-bag.jpg"
					alt="A Coffee Lava bag beside a brewed cup"
					class="h-full w-full object-cover"
					loading="lazy"
				/>
			</div>
			<div
				data-reveal
				class="bg-volcanic flex flex-col justify-center gap-5 rounded-[26px] p-8 sm:p-10 lg:p-12"
			>
				{#each about.closing as p, i (p)}
					<p class="text-pretty {i === 0 ? 'text-ivory text-lead' : 'text-ash-200 leading-relaxed'}">
						{p}
					</p>
				{/each}
				<p class="eyebrow text-lava border-ivory/12 mt-3 border-t pt-5">{brand.formula}</p>
			</div>
		</div>
	</div>
</section>

<!-- ══ The land shapes every cup ════════════════════════════════════════ -->
<section data-parallax-scope class="bg-volcanic relative overflow-hidden py-24 sm:py-32">
	<div class="shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
		<div>
			<p data-reveal class="reveal eyebrow text-lava mb-5">The terroir</p>
			<h2 data-reveal class="reveal font-wider text-display text-ivory mb-8 text-balance">
				The land shapes every cup
			</h2>
			<p data-reveal class="reveal text-ivory/85 text-lead mb-10 text-pretty">
				Altitude slows the cherry. Volcanic ash feeds it. Shade protects it. By the drying beds the
				work that matters is already done — our job from there is restraint.
			</p>

			<dl data-reveal-group class="grid gap-px bg-ivory/10 overflow-hidden rounded-[22px] sm:grid-cols-2">
				{#each [{ k: 'Region', v: 'Berlín, Usulután' }, { k: 'Altitude', v: '1,200–1,500 m' }, { k: 'Varieties', v: 'Bourbon · Pacamara' }, { k: 'Process', v: 'Sun-dried natural' }] as row (row.k)}
					<div data-reveal class="bg-volcanic p-6">
						<dt class="eyebrow text-ash mb-2">{row.k}</dt>
						<dd class="font-condensed text-ivory text-[1.05rem] tracking-wide">{row.v}</dd>
					</div>
				{/each}
			</dl>
		</div>

		<div data-reveal class="reveal relative">
			<div class="relative aspect-[4/5] overflow-hidden rounded-[26px]">
				<img
					src="/img/vista.jpg"
					alt="Looking out over the highland valley from the farm above Berlín"
					class="h-full w-full scale-110 object-cover"
					data-parallax="0.08"
					loading="lazy"
				/>
				<div class="from-volcanic/60 absolute inset-0 bg-gradient-to-t to-transparent"></div>
			</div>
			<blockquote
				class="border-ivory/15 bg-volcanic/75 absolute right-5 bottom-5 left-5 rounded-2xl border p-6 backdrop-blur-md"
			>
				<p class="font-wide text-ivory text-[clamp(0.95rem,1.4vw,1.15rem)] leading-snug">
					“{origin.pull}”
				</p>
			</blockquote>
		</div>
	</div>
</section>

<!-- ══ Timeline ═════════════════════════════════════════════════════════ -->
<section class="bg-volcanic-800 py-24 sm:py-32">
	<div class="shell">
		<div class="mb-14 max-w-2xl sm:mb-20">
			<p data-reveal class="reveal eyebrow text-lava mb-5">{origin.eyebrow}</p>
			<h2 data-reveal class="reveal font-wider text-display text-ivory text-balance">
				{origin.title}
			</h2>
		</div>

		<ol data-reveal-group class="border-ivory/10 border-t">
			{#each timeline as step, i (step.year)}
				<li
					data-reveal
					class="group border-ivory/10 grid items-start gap-8 border-b py-10 lg:grid-cols-[13rem_1fr_0.85fr] lg:gap-12 lg:py-12"
				>
					<div class="flex items-center gap-5 lg:pt-1">
						<span class="font-wider text-lava text-[1.6rem] leading-none">0{i + 1}</span>
						<span class="eyebrow text-ash-400">{step.year}</span>
					</div>
					<div>
						<h3 class="font-wide text-ivory group-hover:text-lava mb-3 text-title transition-colors duration-400">
							{step.title}
						</h3>
						<p class="text-ash-200 max-w-[52ch] leading-relaxed text-pretty">{step.body}</p>
					</div>
					<div class="relative aspect-[16/10] overflow-hidden rounded-[20px] lg:aspect-[16/9]">
						<img
							src={step.image}
							alt={step.alt}
							class="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
							loading="lazy"
						/>
					</div>
				</li>
			{/each}
		</ol>

		<div class="mt-16 sm:mt-20">
			<Stats />
		</div>
	</div>
</section>

<!-- ══ Not a cause ══════════════════════════════════════════════════════ -->
<section class="bg-ivory text-volcanic py-24 sm:py-32">
	<div class="shell max-w-4xl text-center">
		<span
			data-reveal
			class="reveal border-lava/30 text-lava mx-auto mb-8 grid h-14 w-14 place-items-center rounded-full border"
		>
			<Icon name="flame" size={26} stroke={1.5} />
		</span>
		<h2
			data-reveal
			class="reveal font-wide text-volcanic text-[clamp(1.35rem,2.9vw,2.4rem)] leading-[1.12] text-balance"
		>
			Exceptional coffee, direct relationships, and quality that generates
			<span class="text-lava">lasting value</span> for everyone involved.
		</h2>
		<div data-reveal class="reveal mt-10 flex flex-wrap justify-center gap-3">
			<Button href="/products" variant="dark">Shop the roasts</Button>
			<Button href="/values" variant="dark" badge={false}>Read our values</Button>
		</div>
	</div>
</section>
