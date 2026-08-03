<script lang="ts">
	/**
	 * Brand icon set — board 10 of the volcanic brand board.
	 * Line-art, 1.5 stroke, currentColor.
	 */
	type Name = 'bitcoin' | 'mountain' | 'flame' | 'sunburst' | 'book' | 'arrow' | 'plus' | 'leaf';

	let {
		name,
		size = 24,
		stroke = 1.5,
		class: klass = ''
	}: { name: Name; size?: number | string; stroke?: number; class?: string } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width={stroke}
	stroke-linecap="round"
	stroke-linejoin="round"
	class={klass}
	aria-hidden="true"
>
	{#if name === 'bitcoin'}
		<circle cx="12" cy="12" r="9.25" />
		<path d="M9.4 7.4v9.2M11.6 6.2v1.2M11.6 16.6v1.2M14 6.2v1.2M14 16.6v1.2" />
		<path
			d="M9.4 7.4h4.05a2.3 2.3 0 0 1 0 4.6H9.4m0 0h4.6a2.3 2.3 0 0 1 0 4.6H9.4M7.6 7.4h1.8m-1.8 9.2h1.8"
		/>
	{:else if name === 'mountain'}
		<path d="M1.5 18.5 8 7l3.1 5.4" />
		<path d="m6.4 18.5 5-8.6 5.2 8.6" />
		<path d="M13.4 14.2 16 9.6l6.5 8.9H1.5" />
		<path d="M8 7l1.7 1M16 9.6l1.6 1" />
	{:else if name === 'flame'}
		<path
			d="M12 2.5c.9 3 3 4.2 4.6 6.2A7.4 7.4 0 0 1 18.4 14a6.4 6.4 0 1 1-12.8 0c0-2.1.9-3.6 2-5 .4 1 1 1.6 1.8 1.9-.4-3.3.6-6.2 2.6-8.4Z"
		/>
		<path d="M12 21.4a3.5 3.5 0 0 1-1.9-6.5c.3 1 .9 1.4 1.7 1.6-.4-1.6.1-2.9 1.1-3.9a4.6 4.6 0 0 1 1.1 2.9 3.5 3.5 0 0 1-2 5.9Z" />
	{:else if name === 'sunburst'}
		<circle cx="12" cy="12" r="3.1" fill="currentColor" stroke="none" />
		<path
			d="M12 1.6v4.2M12 18.2v4.2M1.6 12h4.2M18.2 12h4.2M4.7 4.7l3 3M16.3 16.3l3 3M19.3 4.7l-3 3M7.7 16.3l-3 3"
		/>
		<path d="M8.2 2.6l1 3.1M14.8 18.3l1 3.1M2.6 15.8l3.1-1M18.3 9.2l3.1-1M2.6 8.2l3.1 1M18.3 14.8l3.1 1M8.2 21.4l1-3.1M14.8 5.7l1-3.1" opacity=".55" />
	{:else if name === 'book'}
		<path d="M12 6.4C10.3 5 8.2 4.4 5.2 4.4H2.6v13.9h2.6c3 0 5.1.6 6.8 2 1.7-1.4 3.8-2 6.8-2h2.6V4.4h-2.6c-3 0-5.1.6-6.8 2Z" />
		<path d="M12 6.4v13.9" />
	{:else if name === 'leaf'}
		<path d="M4 20C3 14 6 8 12.5 6.2 16 5.2 18.5 4 20 2.5c1.2 5.5-.4 12-6 14.4-3 1.3-6.4 1-8-1.3" />
		<path d="M4 20c1.5-5 4.6-8.6 9.2-11" />
	{:else if name === 'plus'}
		<path d="M12 5v14M5 12h14" />
	{:else}
		<path d="M6.5 17.5 17.5 6.5M9 6.5h8.5V15" />
	{/if}
</svg>
