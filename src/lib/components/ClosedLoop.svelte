<script lang="ts">
	import { bitcoin } from '$lib/content';
	import Icon from './Icon.svelte';

	const icons = ['mountain', 'leaf', 'flame', 'bitcoin'] as const;
</script>

<section id="loop" class="bg-volcanic-800 relative overflow-hidden py-24 sm:py-32">
	<div
		class="topo pointer-events-none absolute -top-1/3 -right-1/4 h-[160%] w-[110%] opacity-[0.10]"
	></div>

	<div class="shell relative">
		<div class="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
			<div>
				<p data-reveal class="reveal eyebrow text-lava mb-5">{bitcoin.eyebrow}</p>
				<h2 data-reveal class="reveal font-wider text-display text-ivory text-balance">
					{bitcoin.title}
				</h2>
			</div>
			<div class="flex flex-col justify-end gap-4">
				<p data-reveal class="reveal text-ivory/85 text-lead text-pretty">{bitcoin.lead}</p>
				<p data-reveal class="reveal text-ash-200 leading-relaxed text-pretty">{bitcoin.body}</p>
			</div>
		</div>

		<!-- The loop -->
		<div data-reveal-group class="mt-16 grid gap-px sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
			{#each bitcoin.loop as node, i (node.step)}
				<div
					data-reveal
					class="group border-ivory/10 bg-volcanic relative border p-7 transition-colors duration-500 sm:p-8 lg:first:rounded-l-[26px] lg:last:rounded-r-[26px]"
				>
					<div class="mb-8 flex items-center justify-between">
						<span
							class="text-lava border-lava/30 group-hover:bg-lava group-hover:text-volcanic grid h-12 w-12 place-items-center rounded-full border transition-colors duration-500"
						>
							<Icon name={icons[i]} size={22} stroke={1.5} />
						</span>
						<span class="font-wider text-ivory/12 text-3xl leading-none">{node.step}</span>
					</div>
					<h3 class="font-wide text-title text-ivory mb-3">{node.title}</h3>
					<p class="text-ash-200 text-[0.92rem] leading-relaxed text-pretty">{node.body}</p>

					<!-- Connector arrow between nodes -->
					{#if i < bitcoin.loop.length - 1}
						<span
							class="bg-lava text-volcanic absolute top-1/2 -right-3 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full lg:grid"
						>
							<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
								<path d="M5 12h14M13 6l6 6-6 6" />
							</svg>
						</span>
					{/if}
				</div>
			{/each}
		</div>

		<p
			data-reveal
			class="reveal font-wide text-ivory mt-14 text-center text-[clamp(1.15rem,2.4vw,2rem)] text-balance"
		>
			{bitcoin.kicker}
		</p>
	</div>
</section>
