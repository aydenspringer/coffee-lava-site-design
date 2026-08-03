<script lang="ts">
	import Icon from './Icon.svelte';

	let {
		items,
		speed = 34,
		tone = 'lava',
		reverse = false,
		icon = 'sunburst',
		class: klass = ''
	}: {
		items: readonly string[];
		speed?: number;
		tone?: 'lava' | 'dark' | 'ivory';
		reverse?: boolean;
		icon?: 'sunburst' | 'bitcoin' | 'mountain' | 'flame';
		class?: string;
	} = $props();

	const tones = {
		lava: 'bg-lava text-volcanic',
		dark: 'bg-volcanic text-ivory',
		ivory: 'bg-ivory text-volcanic'
	};
</script>

<div class="relative flex overflow-hidden {tones[tone]} {klass}" aria-hidden="true">
	{#each [0, 1] as copy (copy)}
		<div
			class="flex shrink-0 items-center gap-8 py-4 pr-8 whitespace-nowrap sm:gap-12 sm:pr-12"
			style="animation: marquee {speed}s linear infinite {reverse ? 'reverse' : ''}"
		>
			{#each items as item (item)}
				<span class="font-wide flex items-center gap-8 text-[clamp(0.8rem,1.35vw,1.05rem)] sm:gap-12">
					{item}
					<Icon name={icon} size={16} stroke={1.6} class="shrink-0 opacity-70" />
				</span>
			{/each}
		</div>
	{/each}
</div>

<style>
	@keyframes marquee {
		to {
			transform: translateX(-100%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		div > div {
			animation: none !important;
		}
	}
</style>
