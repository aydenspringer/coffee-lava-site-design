<script lang="ts">
	import Icon from './Icon.svelte';
	import type { Snippet } from 'svelte';

	let {
		href = undefined,
		variant = 'lava',
		badge = true,
		badgeClass = '',
		class: klass = '',
		children,
		...rest
	}: {
		href?: string;
		variant?: 'lava' | 'ivory' | 'ghost' | 'dark';
		badge?: boolean;
		badgeClass?: string;
		class?: string;
		children: Snippet;
		[key: string]: unknown;
	} = $props();

	const badgeTone = $derived(
		badgeClass ||
			{
				lava: 'bg-lava text-volcanic',
				ivory: 'bg-ivory text-volcanic',
				ghost: 'border border-ivory/35 text-ivory',
				dark: 'bg-volcanic text-ivory'
			}[variant]
	);
</script>

{#snippet inner()}
	{#if badge}
		<span class="btn-badge {badgeTone}"><Icon name="arrow" size={17} stroke={2} /></span>
	{/if}
	<span class="btn btn-{variant}">{@render children()}</span>
{/snippet}

{#if href}
	<a {href} class="btn-group inline-flex items-center gap-2 {klass}" {...rest}>
		{@render inner()}
	</a>
{:else}
	<button class="btn-group inline-flex cursor-pointer items-center gap-2 {klass}" {...rest}>
		{@render inner()}
	</button>
{/if}
