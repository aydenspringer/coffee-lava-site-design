<script lang="ts">
	import { page } from '$app/state';
	import { nav } from '$lib/content';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';

	let scrolled = $state(false);
	let open = $state(false);

	const isActive = (href: string) =>
		href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href);

	$effect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	});
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 24)} />

<header class="pointer-events-none fixed inset-x-0 top-0 z-50">
	<div class="shell pointer-events-auto">
		<div
			class="mt-3 flex items-center justify-between gap-4 rounded-full border px-3 py-2.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 sm:mt-4 sm:px-4
			{scrolled || open
				? 'border-ivory/12 bg-volcanic/80 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl'
				: 'border-transparent bg-transparent'}"
		>
			<a href="/" class="shrink-0 pl-1.5 text-[0.95rem] sm:text-[1.05rem]" aria-label="Coffee Lava — home">
				<Logo />
			</a>

			<!-- Desktop links -->
			<nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
				{#each nav as item (item.href)}
					<a
						href={item.href}
						class="eyebrow relative rounded-full px-4 py-2.5 transition-colors duration-300
						{isActive(item.href) ? 'text-lava' : 'text-ivory/65 hover:text-ivory'}"
					>
						{item.label}
						{#if isActive(item.href)}
							<span class="bg-lava absolute inset-x-4 bottom-1.5 h-px"></span>
						{/if}
					</a>
				{/each}
			</nav>

			<div class="flex items-center gap-2">
				<a
					href="/products"
					class="btn btn-lava hidden !px-6 !py-3 text-[0.72rem] sm:inline-flex"
				>
					Shop coffee
				</a>
				<button
					class="border-ivory/20 text-ivory grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 lg:hidden"
					onclick={() => (open = !open)}
					aria-expanded={open}
					aria-label={open ? 'Close menu' : 'Open menu'}
				>
					<span class="relative block h-3 w-4">
						<span
							class="bg-ivory absolute inset-x-0 top-0 h-[1.5px] transition-transform duration-300 {open
								? 'translate-y-[5.5px] rotate-45'
								: ''}"
						></span>
						<span
							class="bg-ivory absolute inset-x-0 bottom-0 h-[1.5px] transition-transform duration-300 {open
								? '-translate-y-[5.5px] -rotate-45'
								: ''}"
						></span>
					</span>
				</button>
			</div>
		</div>
	</div>
</header>

<!-- Mobile drawer -->
{#if open}
	<div class="bg-volcanic/97 fixed inset-0 z-40 backdrop-blur-xl lg:hidden">
		<div class="shell flex h-full flex-col justify-between pt-28 pb-10">
			<nav class="flex flex-col" aria-label="Mobile">
				{#each nav as item, i (item.href)}
					<a
						href={item.href}
						onclick={() => (open = false)}
						class="border-ivory/10 font-wide flex items-baseline gap-4 border-b py-5 text-[clamp(2rem,10vw,3rem)] leading-none transition-colors
						{isActive(item.href) ? 'text-lava' : 'text-ivory'}"
					>
						<span class="eyebrow text-ash-400 w-8 shrink-0">0{i + 1}</span>
						{item.label}
					</a>
				{/each}
			</nav>
			<div class="space-y-6">
				<a href="/products" onclick={() => (open = false)} class="btn btn-lava w-full justify-center">
					Shop coffee <Icon name="arrow" size={15} stroke={2.2} />
				</a>
				<p class="eyebrow text-ash-400">Fueled by nature · Powered by Bitcoin</p>
			</div>
		</div>
	</div>
{/if}
