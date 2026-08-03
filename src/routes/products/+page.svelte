<script lang="ts">
	import { roasts, reserve } from '$lib/content';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Marquee from '$lib/components/Marquee.svelte';
	import Button from '$lib/components/Button.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Faq from '$lib/components/Faq.svelte';

	const brewing = [
		{ icon: 'flame', method: 'Pour-over', ratio: '1:16', grind: 'Medium-fine', best: 'Light roast' },
		{ icon: 'sunburst', method: 'Filter batch', ratio: '1:16.5', grind: 'Medium', best: 'Medium roast' },
		{ icon: 'mountain', method: 'French press', ratio: '1:14', grind: 'Coarse', best: 'Dark roast' },
		{ icon: 'bitcoin', method: 'Espresso', ratio: '1:2', grind: 'Fine', best: 'Dark roast' }
	] as const;

	const included = [
		'10 oz (283 g), whole bean',
		'Roasted to order, ships in 48 hours',
		'Harvest and lot printed on the bag',
		'$1 back to the farm community'
	];
</script>

<svelte:head>
	<title>Products — Coffee Lava</title>
	<meta
		name="description"
		content="Three roast depths of single-farm Volcanic Highlands Bourbon, plus the unlisted Pacamara Reserve. Whole bean, 10 oz, from Berlín, El Salvador."
	/>
</svelte:head>

<PageHeader
	eyebrow="Products"
	title="One lot, taken three ways"
	lead="Same farm, same harvest. All that changes is how far we take the roast."
	image="/img/canopy.jpg"
	alt="Shade canopy above the coffee rows"
>
	<div class="flex flex-wrap items-center gap-x-8 gap-y-3">
		{#each ['Whole bean · 10 oz', 'Harvest Dec — May', 'Ships in 48 hrs'] as item (item)}
			<span class="text-ash-200 flex items-center gap-2.5 text-sm">
				<span class="bg-lava h-1.5 w-1.5 rounded-full"></span>{item}
			</span>
		{/each}
	</div>
</PageHeader>

<Marquee items={['Light', 'Medium', 'Dark', 'Pacamara reserve']} tone="lava" speed={28} />

<!-- ══ Roast detail rows ════════════════════════════════════════════════ -->
<section class="bg-volcanic py-20 sm:py-28">
	<div class="shell">
		<div class="mb-12 sm:mb-14">
			<h2 data-reveal class="reveal font-wider text-display text-ivory">
				The Bourbon three
			</h2>
		</div>

		<div data-reveal-group class="border-ivory/10 border-t">
			{#each roasts as roast, i (roast.slug)}
				<article
					id={roast.slug}
					data-reveal
					class="group border-ivory/10 scroll-mt-28 border-b py-12 lg:py-16"
					style="--accent:{roast.accent}"
				>
					<div
						class="grid items-center gap-10 lg:gap-16 {i % 2 === 1
							? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]'
							: 'lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]'}"
					>
						<!-- Bag -->
						<div class="relative flex justify-center {i % 2 === 1 ? 'lg:order-2' : ''}">
							<div
								class="absolute inset-0 opacity-45 blur-[80px] transition-opacity duration-700 group-hover:opacity-75"
								style="background:radial-gradient(ellipse 55% 45% at 50% 55%, var(--accent), transparent 70%)"
							></div>
							<img
								src={roast.image}
								alt="Coffee Lava {roast.name}, {roast.variety}, 10 oz bag"
								class="relative w-[min(60vw,270px)] drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)] transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-3 lg:w-full"
								width="896"
								height="1195"
								loading={i === 0 ? 'eager' : 'lazy'}
							/>
						</div>

						<!-- Detail -->
						<div class="max-w-[46rem]">
							<div class="mb-5 flex flex-wrap items-center gap-3">
								<span class="eyebrow text-lava">{roast.variety}</span>
								{#if roast.badge}
									<span class="border-ivory/18 text-ash-200 rounded-full border px-3 py-1.5 text-xs">
										{roast.badge}
									</span>
								{/if}
							</div>

							<div class="mb-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
								<h3 class="font-wider text-ivory text-[clamp(1.7rem,3vw,2.6rem)] leading-none">
									{roast.name}
								</h3>
								<span class="font-wider text-lava text-[clamp(1.2rem,1.7vw,1.6rem)] leading-none">
									{roast.price}
								</span>
							</div>

							<p class="text-ivory/85 text-lead mb-8 max-w-[54ch] text-pretty">{roast.body}</p>

							<div class="mb-8 grid max-w-[36rem] gap-7 sm:grid-cols-[1fr_13rem] sm:items-end">
								<div>
									<p class="eyebrow text-ash mb-3">Tasting notes</p>
									<ul class="flex flex-wrap gap-2">
										{#each roast.notes as note (note)}
											<li class="border-ivory/15 text-ivory rounded-full border px-4 py-2 text-sm">
												{note}
											</li>
										{/each}
									</ul>
								</div>
								<div>
									<div
										class="text-ash mb-2 flex justify-between text-[0.68rem] tracking-[0.14em] uppercase"
									>
										<span>Light</span><span>Dark</span>
									</div>
									<div class="bg-ivory/12 relative h-[5px] w-full overflow-hidden rounded-full">
										<span
											class="absolute inset-y-0 left-0 rounded-full"
											style="width:{roast.profile}%;background:var(--accent)"
										></span>
									</div>
								</div>
							</div>

							<div class="flex flex-wrap items-center gap-4">
								<Button href="/products">Add to bag — {roast.price}</Button>
								<span class="text-ash text-sm">10 oz · whole bean</span>
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ══ Pacamara reserve ═════════════════════════════════════════════════ -->
<section
	id="reserve"
	data-parallax-scope
	class="grain bg-volcanic-800 relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32"
>
	<div class="absolute inset-0 -z-30">
		<img
			src="/img/elsalvador-night.jpg"
			alt=""
			class="h-full w-full scale-115 object-cover opacity-25"
			data-parallax="0.1"
			loading="lazy"
		/>
	</div>
	<div
		class="from-volcanic-800 via-volcanic-800/85 to-volcanic-800 absolute inset-0 -z-20 bg-gradient-to-b"
	></div>
	<div
		class="bg-lava/18 pointer-events-none absolute top-1/2 left-[22%] -z-10 h-[32vw] w-[32vw] -translate-y-1/2 rounded-full blur-[120px]"
	></div>

	<div class="shell relative grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
		<div class="relative flex justify-center">
			<img
				data-reveal
				src={reserve.image}
				alt="Coffee Lava Pacamara Reserve, 10 oz bag"
				class="reveal w-[min(60vw,300px)] drop-shadow-[0_50px_70px_rgba(0,0,0,0.75)] lg:w-full lg:max-w-[360px]"
				width="896"
				height="1195"
				loading="lazy"
			/>
		</div>

		<div>
			<div data-reveal class="reveal mb-6 flex flex-wrap items-center gap-3">
				<span class="border-lava text-lava eyebrow rounded-full border px-3.5 py-2">
					{reserve.eyebrow}
				</span>
				<span class="font-wider text-ivory text-lg">{reserve.price}</span>
			</div>
			<h2 data-reveal class="reveal font-wider text-display text-ivory mb-7 text-balance">
				{reserve.title}
			</h2>
			<p data-reveal class="reveal text-ivory/85 text-lead mb-5 max-w-[48ch] text-pretty">
				{reserve.body}
			</p>
			<p data-reveal class="reveal text-ash-200 mb-8 max-w-[52ch] leading-relaxed text-pretty">
				{reserve.detail}
			</p>
			<ul data-reveal class="reveal mb-9 flex flex-wrap gap-2">
				{#each reserve.notes as note (note)}
					<li class="border-ivory/15 text-ivory rounded-full border px-4 py-2 text-sm">{note}</li>
				{/each}
			</ul>

			<form
				data-reveal
				class="reveal flex max-w-md flex-wrap items-center gap-3"
				onsubmit={(e) => e.preventDefault()}
			>
				<input
					type="text"
					placeholder="Access code"
					aria-label="Reserve access code"
					class="border-ivory/20 focus:border-lava placeholder:text-ash text-ivory min-w-0 flex-1 rounded-full border bg-transparent px-6 py-3.5 text-sm outline-none transition-colors"
				/>
				<Button badge={false}>Unlock</Button>
			</form>
		</div>
	</div>
</section>

<!-- ══ What's in the bag ════════════════════════════════════════════════ -->
<section class="bg-ivory text-volcanic py-24 sm:py-32">
	<div class="shell">
		<div class="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
			<div>
				<p data-reveal class="reveal eyebrow text-lava mb-5">Every order</p>
				<h2 data-reveal class="reveal font-wider text-display text-volcanic mb-8 text-balance">
					What lands on your doorstep
				</h2>
				<ul data-reveal-group class="border-volcanic/15 border-t">
					{#each included as item (item)}
						<li
							data-reveal
							class="border-volcanic/15 text-earth flex items-start gap-4 border-b py-5"
						>
							<span class="text-lava mt-0.5 shrink-0">
								<Icon name="plus" size={18} stroke={2} />
							</span>
							<span class="text-pretty">{item}</span>
						</li>
					{/each}
				</ul>
			</div>

			<div>
				<p data-reveal class="reveal eyebrow text-lava mb-5">Brewing</p>
				<h2 data-reveal class="reveal font-wider text-display text-volcanic mb-8 text-balance">
					Where each roast lands best
				</h2>
				<div
					data-reveal-group
					class="bg-volcanic/12 grid gap-px overflow-hidden rounded-[26px] sm:grid-cols-2"
				>
					{#each brewing as b (b.method)}
						<div data-reveal class="bg-ivory flex flex-col gap-5 p-7">
							<span
								class="text-lava border-lava/25 grid h-11 w-11 place-items-center rounded-full border"
							>
								<Icon name={b.icon} size={20} stroke={1.5} />
							</span>
							<div>
								<h3 class="font-wide text-volcanic mb-3 text-[1.1rem]">{b.method}</h3>
								<dl class="text-earth/80 space-y-1.5 text-sm">
									<div class="flex justify-between gap-4">
										<dt class="text-earth/55">Ratio</dt>
										<dd class="font-condensed tracking-wide">{b.ratio}</dd>
									</div>
									<div class="flex justify-between gap-4">
										<dt class="text-earth/55">Grind</dt>
										<dd class="font-condensed tracking-wide">{b.grind}</dd>
									</div>
									<div class="flex justify-between gap-4">
										<dt class="text-earth/55">Best with</dt>
										<dd class="text-lava font-condensed tracking-wide">{b.best}</dd>
									</div>
								</dl>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<Faq />

<!-- ══ CTA ══════════════════════════════════════════════════════════════ -->
<section class="bg-volcanic border-ivory/10 border-t py-24 sm:py-32">
	<div class="shell text-center">
		<h2
			data-reveal
			class="reveal font-wider text-display text-ivory mx-auto max-w-[14ch] text-balance"
		>
			Five hundred bags. <span class="text-lava">One harvest.</span>
		</h2>
		<div data-reveal class="reveal mt-10 flex justify-center">
			<Button href="/products">Shop coffee</Button>
		</div>
	</div>
</section>
