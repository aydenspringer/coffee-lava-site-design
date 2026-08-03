<script lang="ts">
	import { brand, footer, nav } from '$lib/content';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	let email = $state('');
	let sent = $state(false);

	function subscribe(e: SubmitEvent) {
		e.preventDefault();
		if (!email) return;
		sent = true;
		email = '';
	}

	const year = new Date().getFullYear();
</script>

<footer class="bg-volcanic relative overflow-hidden">
	<!-- Topographic brand pattern, bled off the bottom edge -->
	<div
		class="topo pointer-events-none absolute -bottom-[38%] left-1/2 h-[130%] w-[190%] -translate-x-1/2 opacity-[0.13]"
	></div>

	<div class="shell relative py-20 sm:py-28">
		<!-- Newsletter -->
		<div class="border-ivory/12 grid gap-10 border-b pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:pb-20">
			<div>
				<p class="eyebrow text-lava mb-5">Join the presale list</p>
				<h2 class="font-wide text-headline text-balance">
					Get first access to<br class="hidden sm:block" /> the next harvest
				</h2>
			</div>
			<div class="flex flex-col justify-end">
				<form onsubmit={subscribe} class="border-ivory/20 focus-within:border-lava flex items-center gap-3 border-b pb-3 transition-colors">
					<input
						bind:value={email}
						type="email"
						required
						placeholder="your@email.com"
						aria-label="Email address"
						class="placeholder:text-ash-400 text-ivory w-full bg-transparent py-2 text-lg outline-none"
					/>
					<button
						type="submit"
						class="bg-lava text-volcanic hover:bg-ivory grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-300"
						aria-label="Subscribe"
					>
						<Icon name="arrow" size={17} stroke={2.2} />
					</button>
				</form>
				<p class="mt-4 min-h-5 text-sm {sent ? 'text-sage-300' : 'text-ash'}">
					{sent
						? 'You’re on the list. We’ll write when the lot lands.'
						: 'Harvest updates and reserve drops. No noise.'}
				</p>
			</div>
		</div>

		<!-- Link grid -->
		<div class="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
			<div class="max-w-sm">
				<Logo class="mb-5 text-[1.1rem]" />
				<p class="text-ash-200 text-pretty leading-relaxed">{footer.blurb}</p>
				<div class="text-ash-400 mt-7 flex gap-3">
					{#each ['mountain', 'bitcoin', 'flame', 'sunburst', 'book'] as const as ic (ic)}
						<span class="border-ivory/12 grid h-9 w-9 place-items-center rounded-full border">
							<Icon name={ic} size={16} stroke={1.4} />
						</span>
					{/each}
				</div>
			</div>

			{#each footer.columns as col (col.title)}
				<div>
					<h3 class="eyebrow text-ash-400 mb-5">{col.title}</h3>
					<ul class="space-y-3">
						{#each col.links as link (link.label)}
							<li>
								<a
									href={link.href}
									class="text-ivory/85 hover:text-lava text-[0.95rem] transition-colors duration-300"
								>
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}

			<div>
				<h3 class="eyebrow text-ash-400 mb-5">Navigate</h3>
				<ul class="space-y-3">
					{#each nav as link (link.href)}
						<li>
							<a
								href={link.href}
								class="text-ivory/85 hover:text-lava text-[0.95rem] transition-colors duration-300"
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<!-- Oversized wordmark -->
		<div class="mask-fade-b border-ivory/12 select-none border-t pt-10">
			<p
				class="font-wider text-ivory/10 w-full text-center text-[clamp(2.1rem,10.2vw,10rem)] leading-[0.85] whitespace-nowrap"
			>
				Coffee&nbsp;Lava
			</p>
		</div>

		<div
			class="text-ash flex flex-col-reverse items-center justify-between gap-6 pt-8 text-xs sm:flex-row"
		>
			<p>© {year} {brand.name}. {brand.origin}.</p>
			<p class="eyebrow text-lava text-center">{footer.closing}</p>
			<ul class="flex gap-5">
				{#each footer.legal as item (item)}
					<li><a href="/" class="hover:text-ivory transition-colors">{item}</a></li>
				{/each}
			</ul>
		</div>
	</div>
</footer>
