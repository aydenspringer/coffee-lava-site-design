<script lang="ts">
	import { pillars } from '$lib/content';
	import Icon from './Icon.svelte';
</script>

<section class="bg-ivory text-volcanic py-20 sm:py-28">
	<div class="shell">
		<div class="mb-12 sm:mb-14">
			<p data-reveal class="reveal eyebrow text-lava mb-5">What we stand on</p>
			<h2 data-reveal class="reveal font-wider text-display text-volcanic">
				Four non-negotiables
			</h2>
		</div>

		<div data-reveal-group class="grid gap-px bg-volcanic/12 overflow-hidden rounded-[26px] sm:grid-cols-2 lg:grid-cols-4">
			{#each pillars as pillar, i (pillar.title)}
				<div data-reveal class="group bg-ivory relative flex flex-col gap-6 p-8 sm:p-9">
					<div class="flex items-center justify-between">
						<span
							class="text-lava border-lava/25 group-hover:bg-lava group-hover:text-ivory grid h-14 w-14 place-items-center rounded-full border transition-colors duration-500"
						>
							<Icon name={pillar.icon} size={26} stroke={1.5} />
						</span>
						<span class="font-wider text-volcanic/8 text-3xl leading-none">0{i + 1}</span>
					</div>
					<div>
						<h3 class="font-wide text-lava mb-3 text-[1.25rem]">{pillar.title}</h3>
						<p class="text-earth/85 leading-relaxed text-pretty">{pillar.body}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
