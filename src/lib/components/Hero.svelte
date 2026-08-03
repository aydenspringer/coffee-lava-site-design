<script lang="ts">
	import { hero } from '$lib/content';
	import Icon from './Icon.svelte';
	import Bean from './Bean.svelte';
	import Button from './Button.svelte';
	import { initGsap, prefersReducedMotion, splitWords } from '$lib/motion';

	let root: HTMLElement;
	let title: HTMLElement;
	let bag: HTMLImageElement;

	/** Scattered around the headline, clear of the centre column. */
	const beans = [
		{ top: '9%', left: '7%', size: 44, rot: -22 },
		{ top: '26%', left: '19%', size: 30, rot: 34 },
		{ top: '54%', left: '9%', size: 38, rot: -8 },
		{ top: '74%', left: '21%', size: 26, rot: 52 },
		{ top: '14%', left: '86%', size: 40, rot: 18 },
		{ top: '33%', left: '76%', size: 27, rot: -40 },
		{ top: '61%', left: '89%', size: 36, rot: 12 },
		{ top: '80%', left: '78%', size: 30, rot: -28 },
		{ top: '5%', left: '46%', size: 22, rot: 62 },
		{ top: '90%', left: '58%', size: 24, rot: -50 }
	];

	$effect(() => {
		const g = initGsap();
		if (!g || !root || prefersReducedMotion()) return;

		const ctx = g.context(() => {
			const words = splitWords(title);
			const tl = g.timeline({ defaults: { ease: 'expo.out' } });

			tl.from('[data-hero-badge]', { opacity: 0, y: 14, duration: 0.8 })
				.from(words, { yPercent: 115, duration: 1.25, stagger: 0.06 }, 0.08)
				.from('[data-hero-copy]', { opacity: 0, y: 18, duration: 0.9 }, 0.45)
				.from('[data-hero-cta]', { opacity: 0, y: 16, duration: 0.9 }, 0.6)
				.from(bag, { opacity: 0, yPercent: 9, scale: 0.95, duration: 1.5, ease: 'power3.out' }, 0.5)
				.from('[data-hero-seal]', { opacity: 0, scale: 0.8, duration: 1, ease: 'back.out(1.7)' }, 1)
				.from('[data-bean]', { opacity: 0, scale: 0.4, duration: 1.1, stagger: 0.05 }, 0.35);

			// Each bean drifts on its own clock so the scatter never reads as a grid.
			g.utils.toArray<HTMLElement>('[data-bean]').forEach((bean, i) => {
				g.to(bean, {
					y: i % 2 ? 22 : -26,
					rotate: `+=${i % 3 ? 18 : -24}`,
					duration: 6 + (i % 5),
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true,
					delay: i * 0.24
				});
			});

			g.to(bag, { y: -14, duration: 3.8, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 1.8 });

			g.to('[data-hero-topo]', {
				rotate: 7,
				scale: 1.09,
				duration: 46,
				repeat: -1,
				yoyo: true,
				ease: 'none'
			});
		}, root);

		return () => ctx.revert();
	});
</script>

<section
	bind:this={root}
	data-parallax-scope
	class="grain bg-volcanic relative isolate flex min-h-[100svh] flex-col items-center overflow-hidden pt-32 sm:pt-36 lg:pt-40"
>
	<!-- Background: coffee growing beneath the farm's shade canopy -->
	<div class="absolute inset-0 -z-30">
		<img
			src="/img/shade-grown-coffee.jpg"
			alt=""
			class="h-full w-full scale-110 object-cover object-[48%_45%] opacity-40"
			data-parallax="0.1"
			fetchpriority="high"
		/>
	</div>
	<div class="from-volcanic/85 via-volcanic/75 to-volcanic absolute inset-0 -z-20 bg-gradient-to-b"></div>

	<!-- Topographic brand pattern -->
	<div
		data-hero-topo
		class="topo pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 opacity-[0.18]"
	></div>

	<!-- Lava glow behind the product -->
	<div
		class="bg-lava/22 pointer-events-none absolute bottom-[-14%] left-1/2 -z-10 h-[52vw] max-h-[620px] w-[52vw] max-w-[620px] -translate-x-1/2 rounded-full blur-[120px]"
	></div>

	<!-- Floating beans -->
	<div class="pointer-events-none absolute inset-0 -z-10">
		{#each beans as bean, i (i)}
			<span
				data-bean
				class="absolute block drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)]"
				style="top:{bean.top};left:{bean.left};transform:rotate({bean.rot}deg)"
			>
				<Bean size={bean.size} />
			</span>
		{/each}
	</div>

	<!-- ── Centred copy ── -->
	<div class="shell relative text-center">
		<div data-hero-badge class="mb-7 flex items-center justify-center gap-3">
			<span class="bg-lava relative flex h-2 w-2 rounded-full">
				<span class="bg-lava absolute inset-0 animate-ping rounded-full opacity-75"></span>
			</span>
			<span class="eyebrow text-lava">{hero.badge}</span>
		</div>

		<h1 bind:this={title} class="font-wider text-hero text-ivory mx-auto">
			{#each hero.titleLines as line, i (line)}
				<span data-line class="block {i === 1 ? 'text-lava' : ''}">{line}</span>
			{/each}
		</h1>

		<p data-hero-copy class="text-ivory/75 text-lead mx-auto mt-7 max-w-[34ch] text-pretty">
			{hero.lead}
		</p>

		<div data-hero-cta class="mt-9 flex justify-center">
			<Button href={hero.primary.href}>{hero.primary.label}</Button>
		</div>
	</div>

	<!-- ── Product, bleeding off the bottom edge ── -->
	<div class="relative mt-10 flex w-full flex-1 justify-center sm:mt-12">
		<div class="relative w-[min(74vw,320px)] translate-y-[7%] sm:w-[min(52vw,380px)] lg:w-[410px]">
			<img
				bind:this={bag}
				src="/img/bag-medium.png"
				alt="Coffee Lava Volcanic Highlands Bourbon, medium roast, 10 oz bag"
				class="relative z-10 block h-auto w-full drop-shadow-[0_60px_80px_rgba(0,0,0,0.85)]"
				width="896"
				height="1195"
				fetchpriority="high"
			/>

			<!-- Rotating seal, hung off the bag's upper-left corner -->
			<div data-hero-seal class="absolute top-[6%] -left-[26%] z-20 hidden sm:block lg:-left-[38%]">
				<div
					class="border-ivory/15 bg-volcanic/60 relative h-[116px] w-[116px] rounded-full border backdrop-blur-md lg:h-[138px] lg:w-[138px]"
				>
					<svg
						viewBox="0 0 120 120"
						class="text-ivory/60 h-full w-full [animation:spin_26s_linear_infinite] motion-reduce:animate-none"
					>
						<defs>
							<path id="sealPath" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
						</defs>
						<text
							font-size="9.6"
							letter-spacing="3.05"
							fill="currentColor"
							font-family="var(--font-display)"
							font-weight="700"
						>
							<textPath href="#sealPath">
								{hero.seal[0].toUpperCase()} · {hero.seal[1].toUpperCase()} ·
							</textPath>
						</text>
					</svg>
					<span class="text-lava absolute inset-0 grid place-items-center">
						<Icon name="mountain" size={34} stroke={1.3} />
					</span>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
