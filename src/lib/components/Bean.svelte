<script lang="ts" module>
	// Gradient ids must be unique per instance or every bean picks up the first fill.
	let seq = 0;
</script>

<script lang="ts">
	let { class: klass = '', size = 34 }: { class?: string; size?: number } = $props();
	const id = `bean${seq++}`;
</script>

<svg
	viewBox="0 0 64 44"
	width={size}
	height={(size * 44) / 64}
	class={klass}
	aria-hidden="true"
	focusable="false"
>
	<defs>
		<radialGradient id="{id}f" cx="34%" cy="26%" r="82%">
			<stop offset="0" stop-color="#7c5637" />
			<stop offset="52%" stop-color="#4a3526" />
			<stop offset="1" stop-color="#1d130c" />
		</radialGradient>
	</defs>
	<ellipse cx="32" cy="22" rx="31" ry="21" fill="url(#{id}f)" />
	<path
		d="M4 21c8.5 8 15 11.5 28 11.5S51 29 60 21"
		fill="none"
		stroke="#120b06"
		stroke-width="2.4"
		stroke-linecap="round"
		opacity="0.55"
	/>
	<path
		d="M5 20C14 12 22 30 32 21s17-9 27-1"
		fill="none"
		stroke="#0d0805"
		stroke-width="3.1"
		stroke-linecap="round"
	/>
	<ellipse cx="22" cy="12" rx="9" ry="4.5" fill="#fff" opacity="0.1" transform="rotate(-14 22 12)" />
</svg>
