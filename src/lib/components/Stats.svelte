<script lang="ts">
	import { stats } from '$lib/content';

	let { tone = 'dark' }: { tone?: 'dark' | 'ivory' } = $props();

	const isDark = $derived(tone === 'dark');
</script>

<div
	data-reveal-group
	class="grid gap-px {isDark ? 'bg-ivory/10' : 'bg-volcanic/12'} overflow-hidden rounded-[26px] sm:grid-cols-2 lg:grid-cols-4"
>
	{#each stats as stat (stat.label)}
		<div
			data-reveal
			class="{isDark ? 'bg-volcanic' : 'bg-ivory'} flex flex-col justify-between gap-6 p-7 sm:p-8"
		>
			<p
				class="font-wider text-lava text-[clamp(1.6rem,2.7vw,2.35rem)] leading-none whitespace-nowrap"
			>
				{stat.value}
			</p>
			<div>
				<p class="font-condensed {isDark ? 'text-ivory' : 'text-volcanic'} text-[0.95rem] tracking-wide">
					{stat.label}
				</p>
				<p class="{isDark ? 'text-ash' : 'text-earth/70'} mt-1.5 text-sm">{stat.sub}</p>
			</div>
		</div>
	{/each}
</div>
