<script lang="ts">
	import { marquee, origin, reserve } from '$lib/content';
	import Hero from '$lib/components/Hero.svelte';
	import Lineup from '$lib/components/Lineup.svelte';
	import Marquee from '$lib/components/Marquee.svelte';
	import Pillars from '$lib/components/Pillars.svelte';
	import ClosedLoop from '$lib/components/ClosedLoop.svelte';
	import Stats from '$lib/components/Stats.svelte';
	import Button from '$lib/components/Button.svelte';
	import Icon from '$lib/components/Icon.svelte';

	/**
	 * Full-bleed image band — the place speaks for itself.
	 * Spans sum to 6 so the row stays flush; the fixed height keeps every
	 * cell the same depth regardless of how many columns it covers.
	 */
	const gallery = [
		{ src: '/img/canopy.jpg', alt: 'Shade canopy over the coffee rows', span: 'sm:col-span-2' },
		{ src: '/img/cherries.jpg', alt: 'Ripe cherries on the branch', span: 'sm:col-span-1' },
		{ src: '/img/soil.jpg', alt: 'A handful of volcanic soil', span: 'sm:col-span-1' },
		{ src: '/img/highlands.jpg', alt: 'The highlands above Berlín', span: 'sm:col-span-2' }
	];
</script>

<svelte:head>
	<title>Coffee Lava — Volcanic ash coffee from Berlín, El Salvador</title>
	<meta
		name="description"
		content="Single-farm coffee grown in volcanic soil in Berlín, El Salvador. No blends, no filler — Bourbon and Pacamara, traded on Bitcoin rails that keep more value at origin."
	/>
</svelte:head>

<Hero />

<Marquee items={marquee} tone="lava" />

<Lineup />

<!-- ══ Let the land talk ════════════════════════════════════════════════ -->
<section class="bg-ivory text-volcanic overflow-hidden">
	<div class="grid lg:grid-cols-[0.85fr_1.15fr]">
		<div class="flex flex-col justify-center px-[var(--gutter)] py-20 sm:py-24">
			<div class="mx-auto w-full max-w-[30rem]">
				<p data-reveal class="reveal eyebrow text-lava mb-6">Grown, not engineered</p>
				<h2 data-reveal class="reveal font-wider text-display text-volcanic max-w-[10ch]">
					Let the land <span class="text-lava">talk</span>
				</h2>
				<p data-reveal class="reveal text-earth/80 text-lead mt-7 text-pretty">
					Volcanic ground, highland air, deep shade. That does more for a cup than any roast curve.
				</p>
				<div data-reveal class="reveal mt-9">
					<Button href="/about" variant="dark">The origin story</Button>
				</div>
			</div>
		</div>

		<div data-parallax-scope class="relative min-h-[70vw] overflow-hidden lg:min-h-[42rem]">
			<img
				src="/img/cherries.jpg"
				alt="Ripe coffee cherries on the branch at the family farm in Berlín, El Salvador"
				class="absolute inset-0 h-full w-full scale-112 object-cover"
				data-parallax="0.1"
				loading="lazy"
			/>
			<div class="from-volcanic/40 absolute inset-0 bg-gradient-to-t to-transparent"></div>
			<p class="eyebrow text-ivory absolute bottom-6 left-6 sm:bottom-8 sm:left-8">
				Harvest · Dec — May
			</p>
		</div>
	</div>
</section>

<Pillars />

<!-- ══ Origin ═══════════════════════════════════════════════════════════ -->
<section class="bg-volcanic-800 relative overflow-hidden py-20 sm:py-28">
	<div class="shell">
		<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
			<!-- Image stack -->
			<div data-parallax-scope class="relative">
				<div class="relative aspect-[4/5] overflow-hidden rounded-[26px]">
					<img
						src="/img/berlin-street.jpg"
						alt="The main street through Berlín, El Salvador, on the way up to the farm"
						class="h-full w-full scale-110 object-cover"
						data-parallax="0.09"
						loading="lazy"
					/>
					<div class="from-volcanic/55 absolute inset-0 bg-gradient-to-t to-transparent"></div>
				</div>

				<div
					data-reveal
					class="reveal border-volcanic-800 absolute -right-2 -bottom-8 hidden w-[42%] overflow-hidden rounded-[22px] border-8 sm:block lg:-right-10"
				>
					<img
						src="/img/soil.jpg"
						alt="A handful of mineral-rich volcanic soil from the farm"
						class="aspect-square w-full object-cover"
						loading="lazy"
					/>
				</div>

				<div
					data-reveal
					class="reveal bg-lava text-volcanic absolute -top-5 -left-3 flex items-center gap-2.5 rounded-full px-5 py-3 sm:-left-6"
				>
					<Icon name="mountain" size={18} stroke={1.8} />
					<span class="eyebrow">1,200m · Volcanic highland</span>
				</div>
			</div>

			<!-- Copy -->
			<div>
				<p data-reveal class="reveal eyebrow text-lava mb-5">{origin.eyebrow}</p>
				<h2 data-reveal class="reveal font-wider text-display text-ivory mb-7 text-balance">
					{origin.title}
				</h2>
				<div data-reveal-group class="space-y-4">
					{#each origin.paragraphs as p, i (p)}
						<p
							data-reveal
							class="text-pretty {i === 0 ? 'text-ivory/90 text-lead' : 'text-ash-200 leading-relaxed'}"
						>
							{p}
						</p>
					{/each}
				</div>

				<blockquote data-reveal class="reveal border-lava mt-9 border-l-2 pl-6">
					<p class="font-wide text-ivory text-[clamp(1.1rem,1.9vw,1.5rem)] text-balance">
						“{origin.pull}”
					</p>
				</blockquote>

				<div data-reveal class="reveal mt-9">
					<Button href="/about" variant="ivory">More about us</Button>
				</div>
			</div>
		</div>

		<div class="mt-16 sm:mt-24">
			<Stats />
		</div>
	</div>
</section>

<Marquee
	items={['Soil', 'Farmer', 'Cup', 'Community', 'Repeat']}
	tone="ivory"
	icon="bitcoin"
	speed={26}
	reverse
/>

<ClosedLoop />

<!-- ══ Pacamara reserve ═════════════════════════════════════════════════ -->
<section
	id="reserve"
	data-parallax-scope
	class="grain bg-volcanic relative isolate overflow-hidden py-20 sm:py-28"
>
	<div class="absolute inset-0 -z-30">
		<img
			src="/img/vista.jpg"
			alt=""
			class="h-full w-full scale-115 object-cover opacity-25"
			data-parallax="0.12"
			loading="lazy"
		/>
	</div>
	<div class="from-volcanic via-volcanic/85 to-volcanic absolute inset-0 -z-20 bg-gradient-to-b"></div>
	<div
		class="bg-lava/16 pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[36vw] w-[36vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
	></div>

	<div class="shell relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
		<div class="relative flex justify-center">
			<img
				data-reveal
				src={reserve.image}
				alt="Coffee Lava Pacamara Reserve, 10 oz bag"
				class="reveal w-[min(62vw,300px)] drop-shadow-[0_50px_70px_rgba(0,0,0,0.7)] lg:w-full lg:max-w-[360px]"
				loading="lazy"
				width="896"
				height="1195"
			/>
			<div
				class="absolute bottom-0 left-1/2 h-8 w-[52%] -translate-x-1/2 rounded-[100%] bg-black/60 blur-2xl"
			></div>
		</div>

		<div>
			<div data-reveal class="reveal mb-6 flex items-center gap-3">
				<span class="border-lava text-lava eyebrow rounded-full border px-3.5 py-2">
					{reserve.eyebrow}
				</span>
				<span class="font-condensed text-ivory text-lg tracking-wide">{reserve.price}</span>
			</div>

			<h2 data-reveal class="reveal font-wider text-display text-ivory mb-6 text-balance">
				{reserve.title}
			</h2>
			<p data-reveal class="reveal text-ivory/85 text-lead mb-7 max-w-[40ch] text-pretty">
				{reserve.body}
			</p>

			<ul data-reveal class="reveal mb-9 flex flex-wrap gap-2">
				{#each reserve.notes as note (note)}
					<li class="border-ivory/15 text-ash-200 rounded-full border px-4 py-2 text-sm">{note}</li>
				{/each}
			</ul>

			<div data-reveal class="reveal">
				<Button href="/products#reserve">{reserve.cta}</Button>
			</div>
		</div>
	</div>
</section>

<!-- ══ The place ════════════════════════════════════════════════════════ -->
<section class="bg-volcanic pb-20 sm:pb-28">
	<div data-reveal-group class="grid grid-cols-2 gap-1.5 sm:grid-cols-6 sm:gap-2">
		{#each gallery as shot (shot.src)}
			<div
				data-reveal
				class="group relative h-[42vw] overflow-hidden sm:h-[22vw] sm:max-h-[320px] {shot.span}"
			>
				<img
					src={shot.src}
					alt={shot.alt}
					class="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
					loading="lazy"
				/>
			</div>
		{/each}
	</div>
</section>

<!-- ══ Closing CTA ══════════════════════════════════════════════════════ -->
<section data-parallax-scope class="grain bg-volcanic relative isolate overflow-hidden py-24 sm:py-32">
	<div class="absolute inset-0 -z-30">
		<img
			src="/img/latte.jpg"
			alt=""
			class="h-full w-full scale-115 object-cover opacity-28"
			data-parallax="0.1"
			loading="lazy"
		/>
	</div>
	<div class="from-volcanic via-volcanic/80 to-volcanic absolute inset-0 -z-20 bg-gradient-to-br"></div>

	<div class="shell relative text-center">
		<h2 data-reveal class="reveal font-wider text-hero text-ivory mx-auto max-w-[12ch]">
			Taste the<br /><span class="text-lava">volcano</span>
		</h2>
		<p data-reveal class="reveal text-ash-200 text-lead mx-auto mt-7 max-w-[34ch] text-pretty">
			Five hundred bags this harvest. Then it’s gone until December.
		</p>
		<div data-reveal class="reveal mt-10 flex justify-center">
			<Button href="/products">Shop coffee</Button>
		</div>
	</div>
</section>
