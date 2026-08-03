<script lang="ts">
	import { faqs } from '$lib/content';
	import Icon from './Icon.svelte';

	let open = $state<number | null>(0);
	const toggle = (i: number) => (open = open === i ? null : i);
</script>

<section id="faq" class="bg-volcanic border-ivory/10 border-t py-24 sm:py-32">
	<div class="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
		<div class="lg:sticky lg:top-32 lg:self-start">
			<p data-reveal class="reveal eyebrow text-lava mb-5">Questions</p>
			<h2 data-reveal class="reveal font-wider text-display text-ivory">
				Straight<br />answers
			</h2>
		</div>

		<div data-reveal-group class="divide-ivory/10 border-ivory/10 divide-y border-t border-b">
			{#each faqs as item, i (item.q)}
				<div data-reveal>
					<h3>
						<button
							class="group flex w-full cursor-pointer items-start gap-6 py-6 text-left"
							onclick={() => toggle(i)}
							aria-expanded={open === i}
							aria-controls="faq-panel-{i}"
						>
							<span class="eyebrow text-ash mt-2 w-7 shrink-0">0{i + 1}</span>
							<span
								class="font-wide flex-1 text-[clamp(1.02rem,1.5vw,1.32rem)] leading-tight transition-colors duration-300 {open ===
								i
									? 'text-lava'
									: 'text-ivory group-hover:text-lava'}"
							>
								{item.q}
							</span>
							<span
								class="border-ivory/18 text-ivory grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-transform duration-500 {open ===
								i
									? 'bg-lava border-lava text-volcanic rotate-135'
									: 'group-hover:border-lava rotate-0'}"
							>
								<Icon name="plus" size={15} stroke={2} />
							</span>
						</button>
					</h3>
					<div
						id="faq-panel-{i}"
						class="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] {open ===
						i
							? 'grid-rows-[1fr]'
							: 'grid-rows-[0fr]'}"
					>
						<div class="overflow-hidden">
							<p class="text-ash-200 max-w-2xl pt-1 pb-7 pl-13 leading-relaxed text-pretty">
								{item.a}
							</p>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
