<script lang="ts">
	import { roasts, reserve } from '$lib/content';
	import Icon from './Icon.svelte';
	import Bean from './Bean.svelte';
	import Button from './Button.svelte';

	/** Three Bourbon roasts plus the reserve — a 2×2 beside the tall frame. */
	const items = [
		...roasts.map((r) => ({
			href: `/products#${r.slug}`,
			name: r.name,
			price: r.price,
			badge: r.badge,
			image: r.image,
			accent: r.accent,
			alt: `Coffee Lava ${r.name}, ${r.variety}, 10 oz bag`
		})),
		{
			href: '/products#reserve',
			// Short enough to hold one line beside the arrow, like the reference.
			name: 'Pacamara',
			price: reserve.price,
			badge: reserve.badge,
			image: reserve.image,
			accent: '#C0392B',
			alt: 'Coffee Lava Pacamara Reserve, 10 oz bag'
		}
	];

	/**
	 * Beans that pop in around the bag on hover. Positions are a percentage of
	 * the panel — a percentage translate would be relative to each bean's own
	 * box, which is far too small to clear the bag.
	 */
	const scatter = [
		{ left: '13%', top: '26%', r: -34, s: 26 },
		{ left: '79%', top: '18%', r: 28, s: 22 },
		{ left: '18%', top: '68%', r: 46, s: 20 },
		{ left: '82%', top: '58%', r: -18, s: 25 },
		{ left: '9%', top: '48%', r: 62, s: 17 },
		{ left: '72%', top: '78%', r: -52, s: 18 }
	];
</script>

<section id="lineup" class="bg-volcanic py-20 sm:py-28">
	<div class="shell">
		<!-- ── Header row ── -->
		<div class="mb-8 flex flex-wrap items-center justify-between gap-6 sm:mb-10">
			<h2 data-reveal class="reveal font-wider text-display text-ivory">The lineup</h2>
			<div data-reveal class="reveal"><Button href="/products">View all</Button></div>
		</div>

		<div class="grid gap-5 lg:grid-cols-3 lg:grid-rows-2 lg:gap-6">
			<!-- ── Tall lifestyle frame ── -->
			<div
				data-reveal
				class="reveal group relative min-h-[60vw] overflow-hidden rounded-[22px] sm:min-h-[52vw] lg:row-span-2 lg:min-h-0"
			>
				<img
					src="/img/shade-grown-coffee.jpg"
					alt="Coffee cherries ripening beneath the shade canopy at the family farm above Berlín"
					class="absolute inset-0 h-full w-full object-cover object-[46%_50%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
					loading="lazy"
					width="2016"
					height="1512"
				/>
				<div class="from-volcanic/70 absolute inset-0 bg-gradient-to-t via-transparent to-transparent"></div>
				<!-- <p class="eyebrow text-ivory absolute bottom-6 left-6 sm:bottom-8 sm:left-8">
					Berlín · Harvest 23/24
				</p> -->
			</div>

			<!-- ── Product cards ── -->
			{#each items as item (item.name)}
				<a
					href={item.href}
					data-reveal
					class="reveal group flex flex-col gap-4"
					style="--accent:{item.accent}"
				>
					<div class="bg-ivory-200 relative aspect-[4/5] overflow-hidden rounded-[22px]">
						<!-- Accent wash on hover -->
						<div
							class="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
							style="background:radial-gradient(ellipse 74% 60% at 50% 46%, color-mix(in srgb, var(--accent) 40%, transparent), transparent 74%)"
						></div>

						<span
							class="bg-ivory-50 text-volcanic absolute top-4 left-4 z-20 rounded-md px-3 py-1.5 text-xs tracking-wide"
						>
							{item.badge}
						</span>
						<span
							class="text-earth/80 font-condensed absolute top-4 right-4 z-20 text-xs tracking-wide"
						>
							{item.price} USD
						</span>

						<!-- Beans, drawn around the bag -->
						{#each scatter as bean, i (i)}
							<span
								data-scatter
								class="pointer-events-none absolute z-0 opacity-0 drop-shadow-[0_6px_10px_rgba(30,20,12,0.3)] transition-all duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100"
								style="left:{bean.left};top:{bean.top};--r:{bean.r}deg;--d:{i * 40}ms"
							>
								<Bean size={bean.s} />
							</span>
						{/each}

						<!-- Bag, tipped like the ref and straightening on hover -->
						<div
							class="absolute inset-0 flex items-center justify-center transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-2"
						>
							<img
								src={item.image}
								alt={item.alt}
								class="relative z-10 h-[74%] w-auto rotate-[-9deg] object-contain drop-shadow-[0_28px_34px_rgba(30,20,12,0.34)] transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-0 group-hover:scale-[1.04]"
								loading="lazy"
								width="896"
								height="1195"
							/>
						</div>

						<!-- Grounding ellipse, as in the reference -->
						<div
							class="bg-volcanic/20 absolute bottom-[9%] left-1/2 h-3 w-[46%] -translate-x-1/2 rounded-[100%] blur-md transition-all duration-[900ms] group-hover:w-[38%] group-hover:opacity-70"
						></div>
					</div>

					<div class="flex items-center justify-between gap-4">
						<h3
							class="font-wider text-ivory group-hover:text-lava text-[clamp(1.15rem,1.9vw,1.7rem)] transition-colors duration-400"
						>
							{item.name}
						</h3>
						<span
							class="border-ivory/20 text-ivory group-hover:bg-lava group-hover:text-volcanic group-hover:border-lava grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 group-hover:rotate-45"
						>
							<Icon name="arrow" size={14} stroke={2} />
						</span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	/* Beans sit behind the bag and pop in around it, one after another. */
	[data-scatter] {
		transform: translate(-50%, -50%) scale(0.3) rotate(0deg);
		transition-delay: 0ms;
	}
	.group:hover [data-scatter],
	.group:focus-visible [data-scatter] {
		transform: translate(-50%, -50%) scale(1) rotate(var(--r));
		transition-delay: var(--d);
	}
	@media (prefers-reduced-motion: reduce) {
		[data-scatter] {
			display: none;
		}
	}
</style>
