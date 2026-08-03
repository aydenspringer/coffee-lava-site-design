/**
 * Single source of truth for site copy.
 * Sourced from webcontent.txt, coffee_lava_master_brief.md and the
 * coffee-lava-brand-volcanic brand board.
 */

export const brand = {
	name: 'Coffee Lava',
	tagline: 'Great coffee. Greater purpose.',
	formula: 'Single-source. Bitcoin-powered. Community-built.',
	descriptor: 'Volcanic ash coffee from El Salvador',
	origin: 'Berlín, El Salvador',
	url: 'coffeelava.net'
};

export const nav = [
	{ label: 'Home', href: '/' },
	{ label: 'About', href: '/about' },
	{ label: 'Products', href: '/products' },
	{ label: 'Values', href: '/values' }
];

export const hero = {
	badge: 'Presale · Limited release',
	titleLines: ['From Volcano', 'To Cup'],
	lead: 'Single-farm coffee from the volcanic highlands of Berlín, El Salvador.',
	primary: { label: 'Shop coffee', href: '/products' },
	secondary: { label: 'Our story', href: '/about' },
	seal: ['From volcanic soil', 'to your cup']
};

export const marquee = [
	'Single origin',
	'Small batch',
	'Volcanic soil',
	'Bitcoin powered',
	'Berlín · El Salvador',
	'No blends. No filler.',
	'Shade grown',
	'Community built'
];

/** Board 02 · Brand values */
export const pillars = [
	{ icon: 'mountain', title: 'Origin', body: 'One farm. One family. One volcanic highland.' },
	{ icon: 'bitcoin', title: 'Connection', body: 'Bitcoin rails. Value settles at origin.' },
	{ icon: 'flame', title: 'Quality', body: 'Small-batch roasted. Never blended.' },
	{ icon: 'book', title: 'Impact', body: '$1 a bag back to the community.' }
] as const;

export type Roast = {
	slug: string;
	name: string;
	roast: string;
	variety: string;
	price: string;
	badge?: string;
	image: string;
	accent: string;
	notes: string[];
	body: string;
	profile: number; // 0–100 roast depth for the meter
};

export const roasts: Roast[] = [
	{
		slug: 'light',
		name: 'Light Roast',
		roast: 'Light',
		variety: 'Volcanic Highlands Bourbon',
		price: '$22',
		badge: 'Bright & floral',
		image: '/img/bag-light.png',
		accent: '#E3A81C',
		notes: ['Stone fruit', 'Cane sugar', 'Jasmine'],
		body: 'The clearest read on the land. Lifted acidity, delicate sweetness.',
		profile: 28
	},
	{
		slug: 'medium',
		name: 'Medium Roast',
		roast: 'Medium',
		variety: 'Volcanic Highlands Bourbon',
		price: '$22',
		badge: 'Best seller',
		image: '/img/bag-medium.png',
		accent: '#FF5A1F',
		notes: ['Milk chocolate', 'Toasted almond', 'Red apple'],
		body: 'Our balance point. Rounded body, fruit still intact.',
		profile: 56
	},
	{
		slug: 'dark',
		name: 'Dark Roast',
		roast: 'Dark',
		variety: 'Volcanic Highlands Bourbon',
		price: '$22',
		badge: 'Bold & deep',
		image: '/img/bag-dark.png',
		accent: '#6C4CB0',
		notes: ['Dark cocoa', 'Molasses', 'Charred cedar'],
		body: 'Weight and low-end sweetness. Holds up through milk.',
		profile: 86
	}
];

export const reserve = {
	slug: 'pacamara',
	name: 'Pacamara Reserve',
	price: '$35',
	image: '/img/bag-pacamara.png',
	eyebrow: 'Unlisted',
	badge: 'Limited',
	title: 'The Pacamara Reserve',
	body: 'A separate varietal, a separate lot. Released by link or code only.',
	detail: 'Never restocked on a schedule.',
	notes: ['Ripe papaya', 'Brown sugar', 'Bergamot'],
	cta: 'Request access'
};

export const stats = [
	{ value: '1', label: 'Family-run farm', sub: 'Berlín, El Salvador' },
	{ value: '1,200m+', label: 'Growing altitude', sub: 'Volcanic highland' },
	{ value: 'Dec–May', label: 'Harvest window', sub: 'Hand-picked, small batch' },
	{ value: '$1', label: 'Per bag, returned', sub: 'To the farm community' }
];

export const origin = {
	eyebrow: 'Origins',
	title: 'Why we started here',
	paragraphs: [
		'One family-run farm in Berlín, El Salvador. Shade-grown Bourbon and Pacamara, hand-picked in small quantities.',
		'It didn’t need improving. It needed to be left alone — and taken seriously.'
	],
	pull: 'The character in the cup is the character of the land.'
};

export const bitcoin = {
	eyebrow: 'The closed loop',
	title: 'Value settles where it starts',
	lead: 'Great coffee was leaving Berlín, and most of the value left with it.',
	body: 'Berlín was already trading in Bitcoin before we arrived. We use the rails that were there.',
	loop: [
		{ step: '01', title: 'Soil', body: 'Volcanic ground at 1,200m.' },
		{ step: '02', title: 'Farmer', body: 'Paid directly. No export desk.' },
		{ step: '03', title: 'Cup', body: 'Small-batch roasted, whole bean.' },
		{ step: '04', title: 'Community', body: '$1 a bag, settled in Berlín.' }
	],
	kicker: 'This isn’t charity. It’s a better deal.'
};

export const about = {
	eyebrow: 'About',
	title: 'Two things built this company',
	lead: 'And neither one makes sense without the other.',
	columns: [
		{
			num: '01',
			title: 'The coffee',
			body: 'Single-farm Bourbon and Pacamara from volcanic soil. No blends. No filler.'
		},
		{
			num: '02',
			title: 'What happens after',
			body: 'Bitcoin moves value straight back to the farm. Fewer middlemen, less friction.'
		}
	],
	closing: [
		'Not a cause. Not a campaign. A company that thinks how trade is structured matters.',
		'Every bag connects you to a place.'
	]
};

export const values = {
	eyebrow: 'Values',
	title: 'What we’re built on',
	lead: 'Quality should create lasting value — for everyone along the way.',
	blocks: [
		{
			num: '01',
			title: 'One farm, nothing added',
			body: 'Grown in volcanic soil and brought to you exactly as it is.',
			image: '/img/cherries.jpg',
			alt: 'Ripe coffee cherries on the branch at the farm in Berlín'
		},
		{
			num: '02',
			title: 'Bitcoin, because it works',
			body: 'Value moves straight to the farm without the drag of legacy rails.',
			image: '/img/bitcoin-country.jpg',
			alt: 'Welcome to Bitcoin Country sign at the El Salvador airport'
		},
		{
			num: '03',
			title: 'The loop stays closed',
			body: 'Soil to farmer to cup to community. A partnership, not a charity.',
			image: '/img/soil.jpg',
			alt: 'A farmer holding a handful of volcanic soil'
		}
	],
	closing: 'Single-source. Bitcoin-powered. Community-built.'
};

export const faqs = [
	{
		q: 'Can I pay in Bitcoin?',
		a: 'Yes — and cards work exactly as you’d expect. Either way, settlement reaches Berlín.'
	},
	{
		q: 'Whole bean or ground?',
		a: 'Whole bean only, 10 oz (283 g). Coffee this specific loses the most after grinding.'
	},
	{
		q: 'When does it ship?',
		a: 'Presale orders ship in the order placed, from the current harvest lot.'
	},
	{
		q: 'Bourbon or Pacamara?',
		a: 'The three Bourbon roasts are one varietal at three depths. Pacamara is a separate lot, released by code.'
	}
];

export const footer = {
	blurb: 'Volcanic ash coffee from one family farm in Berlín, El Salvador.',
	columns: [
		{
			title: 'Shop',
			links: [
				{ label: 'Light Roast', href: '/products#light' },
				{ label: 'Medium Roast', href: '/products#medium' },
				{ label: 'Dark Roast', href: '/products#dark' },
				{ label: 'Pacamara Reserve', href: '/products#reserve' }
			]
		},
		{
			title: 'About the coffee',
			links: [
				{ label: 'Our story', href: '/about' },
				{ label: 'Values', href: '/values' },
				{ label: 'The closed loop', href: '/values#loop' },
				{ label: 'FAQ', href: '/products#faq' }
			]
		}
	],
	legal: ['Terms', 'Privacy', 'Shipping & returns'],
	closing: 'Fueled by nature. Driven by community. Powered by Bitcoin.'
};
