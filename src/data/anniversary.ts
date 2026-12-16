import type { ImageMetadata } from "astro";

import img00WeddingCover from "@/assets/anniversary/00-wedding-cover.jpg";
import img01Lemonade from "@/assets/anniversary/01-lemonade.jpg";
import img02Coffee from "@/assets/anniversary/02-coffee.jpg";
import img03Park from "@/assets/anniversary/03-park.jpg";
import img04GalaxyMural from "@/assets/anniversary/04-galaxy-mural.jpg";
import img05Cinema from "@/assets/anniversary/05-cinema.jpg";
import img06UsWoodwall from "@/assets/anniversary/06-us-woodwall.jpg";
import img07NightMarket from "@/assets/anniversary/07-night-market.jpg";
import img08CatalinaBeach from "@/assets/anniversary/08-catalina-beach.jpg";
import img09CatalinaSangria from "@/assets/anniversary/09-catalina-sangria.jpg";

export const COVER_PHOTO = {
	src: img00WeddingCover,
	alt: "Our wedding kiss beneath the glowing golden arch",
} as const;

export const ANNIVERSARY_START = {
	year: 2024,
	month: 12,
	day: 15,
} as const;

export const ANNIVERSARY_DATE_RANGE = "December 15, 2024 — December 15, 2026";
export const PACIFIC_TIME_ZONE = "America/Los_Angeles";

export const COVER_COPY = {
	eyebrow: "December 15 · Two Years",
	title: "Two years, Seychelle",
	subtitle: ANNIVERSARY_DATE_RANGE,
	ctaLabel: "Open",
	openAriaLabel: "Break the wax seal to open our 2nd anniversary page",
	openedMessage: "Happy 2nd anniversary.",
	closingHint: "Two years down, every year to go.",
} as const;

export interface PhotoItem {
	id: string;
	plate: string;
	src: ImageMetadata;
	alt: string;
	caption: string;
	date: string;
}

export interface FilmItem {
	id: string;
	plate: string;
	src: string;
	poster: string;
	caption: string;
	date: string;
	durationLabel: string;
}

export type StoryBlock =
	| { kind: "hero-portrait"; item: PhotoItem }
	| { kind: "pair"; items: [PhotoItem, PhotoItem] }
	| { kind: "film"; item: FilmItem };

export interface StoryAct {
	roman: string;
	eyebrow: string;
	title: string;
	subtitle: string;
	blocks: StoryBlock[];
}

export const STORY_ACTS: StoryAct[] = [
	{
		roman: "I",
		eyebrow: "Act I · May — July 2026",
		title: "Golden hours & match days",
		subtitle: "Sunny afternoons on a picnic blanket, iced coffee runs, and cheering shoulder to shoulder.",
		blocks: [
			{
				kind: "hero-portrait",
				item: {
					id: "park",
					plate: "01",
					src: img03Park,
					alt: "Seychelle smiling over her shoulder on a plaid picnic blanket under the trees",
					caption: "Golden hour in the park",
					date: "June 2026",
				},
			},
			{
				kind: "pair",
				items: [
					{
						id: "lemonade",
						plate: "02",
						src: img01Lemonade,
						alt: "Seychelle squinting with a sour smile while sipping fresh lemonade",
						caption: "Sweet & sour",
						date: "May 2026",
					},
					{
						id: "coffee",
						plate: "03",
						src: img02Coffee,
						alt: "Seychelle sipping an iced coffee with a red sleeve in a cafe",
						caption: "Coffee run",
						date: "June 2026",
					},
				],
			},
			{
				kind: "film",
				item: {
					id: "crowd-film",
					plate: "04",
					src: "/media/anniversary/crowd-clip.mp4",
					poster: "/media/anniversary/crowd-poster.jpg",
					caption: "In the middle of the crowd",
					date: "June 2026",
					durationLabel: "0:07",
				},
			},
			{
				kind: "pair",
				items: [
					{
						id: "galaxy-mural",
						plate: "05",
						src: img04GalaxyMural,
						alt: "Seychelle holding an LA Galaxy United States scarf in front of a painted mural",
						caption: "Match day",
						date: "July 2026",
					},
					{
						id: "cinema",
						plate: "06",
						src: img05Cinema,
						alt: "Seychelle cozy in leather theater recliner seat E4",
						caption: "Seat E4",
						date: "July 2026",
					},
				],
			},
		],
	},
	{
		roman: "II",
		eyebrow: "Act II · August — September 2026",
		title: "Late summer & Catalina",
		subtitle: "Night markets, spontaneous laughs, and celebrating out on the water in Avalon.",
		blocks: [
			{
				kind: "pair",
				items: [
					{
						id: "us-woodwall",
						plate: "07",
						src: img06UsWoodwall,
						alt: "The two of us smiling and laughing together against a warm wood wall",
						caption: "Always laughing with you",
						date: "August 2026",
					},
					{
						id: "night-market",
						plate: "08",
						src: img07NightMarket,
						alt: "Seychelle smiling playfully at an outdoor night market with a giant baby bottle drink",
						caption: "Night market",
						date: "August 2026",
					},
				],
			},
			{
				kind: "pair",
				items: [
					{
						id: "catalina-sangria",
						plate: "09",
						src: img09CatalinaSangria,
						alt: "Seychelle grinning behind a glass of red sangria on a Catalina patio",
						caption: "Cheers in Avalon",
						date: "September 2026",
					},
					{
						id: "catalina-beach",
						plate: "10",
						src: img08CatalinaBeach,
						alt: "The two of us hugging on the beach in Avalon with sailboats behind us",
						caption: "Catalina, together",
						date: "September 2026",
					},
				],
			},
		],
	},
];

export interface AnniversaryNote {
	icon: "flame" | "home" | "heart";
	title: string;
	body: string;
}

export const ANNIVERSARY_NOTES: AnniversaryNote[] = [
	{
		icon: "flame",
		title: "The warmth you bring",
		body: "You turn ordinary weeknights into places I can’t wait to come home to. Even the quietest evenings feel full when we’re sharing the same room.",
	},
	{
		icon: "home",
		title: "The life we’re building",
		body: "Two years of learning each other deeper, making a home with intention, laughing through the busy seasons, and choosing us every single day.",
	},
	{
		icon: "heart",
		title: "Still my favorite person",
		body: "Watching you step into your own with grace and courage makes me prouder than words can say. You still stop me in my tracks in every room.",
	},
];

export const LETTER_CONTENT = {
	eyebrow: "December 15, 2026",
	greeting: "Happy 2nd anniversary, Seychelle.",
	paragraphs: [
		"Two years ago today, we stood up and promised each other a lifetime. Looking back at everything between December 15, 2024 and tonight, my favorite part isn’t just the big milestones—it’s how natural it feels to do life right beside you.",
		"Thank you for the care you pour into our home, for every meal and late-night conversation, for cheering alongside me in the loud moments and grounding me in the quiet ones. Watching you grow into everything you’re building this year has been one of the greatest privileges of my life.",
		"If the first two years are only the beginning, I cannot wait for every chapter ahead of us. Mahal kita, today and always.",
	],
	signOff: "Always yours",
} as const;
