import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { browser } from '$app/environment';

let registered = false;

export function initGsap() {
	if (!browser) return null;
	if (!registered) {
		gsap.registerPlugin(ScrollTrigger);
		gsap.defaults({ ease: 'power3.out' });
		ScrollTrigger.config({ ignoreMobileResize: true });
		registered = true;
	}
	return gsap;
}

/**
 * Trigger positions are measured before lazy images have height, so anything
 * below the fold can end up anchored to the wrong scroll offset. Re-measure
 * as images settle.
 */
export function refreshOnLoad(root: HTMLElement) {
	if (!browser) return () => {};
	const imgs = Array.from(root.querySelectorAll('img')).filter((i) => !i.complete);
	if (!imgs.length) return () => {};

	let pending = imgs.length;
	const done = () => {
		if (--pending <= 0) ScrollTrigger.refresh();
	};
	imgs.forEach((img) => {
		img.addEventListener('load', done, { once: true });
		img.addEventListener('error', done, { once: true });
	});

	return () => imgs.forEach((img) => img.removeEventListener('load', done));
}

export const prefersReducedMotion = () =>
	browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveals every `[data-reveal]` inside `root` on scroll.
 * Siblings sharing a `[data-reveal-group]` parent stagger together.
 *
 * Entry is detected with IntersectionObserver rather than ScrollTrigger:
 * lazy images keep changing the document height as you scroll, and
 * pre-measured trigger offsets go stale against those shifts. The observer
 * reads live geometry, so a section can never be scrolled past unrevealed.
 * GSAP still owns the tween itself.
 */
export function revealAll(root: HTMLElement) {
	const g = initGsap();
	if (!g) return () => {};

	const all = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
	if (!all.length) return () => {};

	if (prefersReducedMotion()) {
		// Dropping the class is enough — it is what holds the hidden state.
		// Never clearProps here: elements carry inline custom properties
		// (e.g. --accent on roast cards) that GSAP would wipe along with it.
		all.forEach((el) => el.classList.remove('reveal'));
		return () => {};
	}

	root.classList.add('reveal-ready');

	// Each observed element resolves to the batch it animates with: its group's
	// items, or just itself.
	const batchOf = new Map<Element, HTMLElement[]>();
	const observed = new Set<Element>();

	root.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
		const items = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]'));
		if (!items.length) return;
		batchOf.set(group, items);
		observed.add(group);
	});

	all.forEach((el) => {
		if (el.closest('[data-reveal-group]')) return;
		batchOf.set(el, [el]);
		observed.add(el);
	});

	const play = (target: Element) => {
		const items = batchOf.get(target);
		if (!items) return;
		batchOf.delete(target);
		g.to(items, {
			opacity: 1,
			y: 0,
			duration: 0.95,
			stagger: items.length > 1 ? 0.09 : 0,
			ease: 'power3.out',
			overwrite: 'auto'
		});
	};

	const io = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				io.unobserve(entry.target);
				play(entry.target);
			});
		},
		// Fire a little before the element reaches the fold.
		{ rootMargin: '0px 0px -12% 0px', threshold: 0 }
	);

	observed.forEach((el) => io.observe(el));

	return () => {
		io.disconnect();
		g.killTweensOf(all);
	};
}

/** Subtle vertical parallax for `[data-parallax="0.2"]` elements. */
export function parallaxAll(root: HTMLElement) {
	const g = initGsap();
	if (!g || prefersReducedMotion()) return () => {};

	const ctx = g.context(() => {
		root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
			const amount = parseFloat(el.dataset.parallax || '0.15');
			g.fromTo(
				el,
				{ yPercent: -amount * 50 },
				{
					yPercent: amount * 50,
					ease: 'none',
					scrollTrigger: {
						trigger: el.closest('[data-parallax-scope]') ?? el,
						start: 'top bottom',
						end: 'bottom top',
						scrub: true
					}
				}
			);
		});
	}, root);

	return () => ctx.revert();
}

/** Splits text into per-word spans so lines can be masked and lifted in. */
export function splitWords(el: HTMLElement) {
	if (el.dataset.split === 'done') return Array.from(el.querySelectorAll('.word-inner'));
	const lines = el.querySelectorAll<HTMLElement>('[data-line]');
	const targets: HTMLElement[] = [];
	const source = lines.length ? Array.from(lines) : [el];

	source.forEach((line) => {
		const text = line.textContent ?? '';
		line.textContent = '';
		text.split(/(\s+)/).forEach((chunk) => {
			if (!chunk.trim()) {
				line.appendChild(document.createTextNode(chunk));
				return;
			}
			const outer = document.createElement('span');
			outer.className = 'inline-block overflow-hidden align-bottom';
			const inner = document.createElement('span');
			inner.className = 'word-inner inline-block';
			inner.textContent = chunk;
			outer.appendChild(inner);
			line.appendChild(outer);
			targets.push(inner);
		});
	});

	el.dataset.split = 'done';
	return targets;
}

export { gsap, ScrollTrigger };
