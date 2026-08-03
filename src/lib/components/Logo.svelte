<script lang="ts">
	/** Wordmark lockup: volcano-with-bitcoin mark + COFFEE LAVA type. */
	let {
		tone = 'ivory',
		class: klass = ''
	}: { tone?: 'ivory' | 'volcanic'; class?: string } = $props();

	const word = $derived(tone === 'ivory' ? 'text-ivory' : 'text-volcanic');
</script>

<span class="flex items-center gap-2.5 {klass}">
	<svg viewBox="0 0 34 30" class="h-[1.7em] w-auto shrink-0" fill="none" aria-hidden="true">
		<path
			d="M2 25.5 12.6 6.2a1 1 0 0 1 1.75 0L25 25.5H2Z"
			stroke="currentColor"
			stroke-width="1.9"
			stroke-linejoin="round"
			class={word}
		/>
		<path d="M9.6 15.2c2.2 1.6 4.4 1.6 6.6 0" stroke="#FF5A1F" stroke-width="1.7" stroke-linecap="round" />
		<circle cx="26.4" cy="7.6" r="5.6" stroke="#FF5A1F" stroke-width="1.9" />
		<path
			d="M25 4.7v5.8M26.4 3.9v.8M26.4 10.5v.8M25 4.7h2.2a1.45 1.45 0 0 1 0 2.9H25m0 0h2.5a1.45 1.45 0 0 1 0 2.9H25"
			stroke="#FF5A1F"
			stroke-width="1.35"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
	<span class="font-wider text-[0.92em] leading-none tracking-[-0.01em]">
		<span class={word}>Coffee</span>&nbsp;<span class="text-lava">Lava</span>
	</span>
</span>
