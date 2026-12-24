// All personal content lives here. Edit this file to make the site yours.

export type ArticleBlock =
	| { type: "paragraph"; text: string }
	| { type: "heading"; text: string }
	| { type: "quote"; text: string }
	| { type: "list"; items: string[] };

export type Article = {
	slug: string;
	title: string;
	date: string;
	readingTime: string;
	excerpt: string;
	tags: string[];
	body: ArticleBlock[];
};

export type Project = {
	name: string;
	year: string;
	description: string;
	tags: string[];
	href?: string;
};

export const profile = {
	name: "Kiki",
	fullName: "Kiki Abdulloh",
	handle: "kikicreativeans",
	role: "Creative developer & writer",
	headline: "Building quiet, useful things for the web.",
	intro:
		"I'm a developer who cares about the details you feel before you notice them. Here I share what I'm making, and write about design, code, and everything in between.",
	about: [
		"I work at the intersection of design and engineering — turning rough ideas into interfaces that feel considered, fast, and easy to live with.",
		"I like small tools, clear writing, typography that breathes, and shipping things that work without asking for attention.",
		"Most of my notes here are short. They're a way to think out loud and keep track of what I learn along the way.",
	],
	email: "kiki@creativeans.com",
	availability: "Open to interesting projects and conversations",
	// Replace these with your real profiles before publishing.
	links: [
		{ label: "GitHub", href: "https://github.com/kikicreativeans" },
		{ label: "X / Twitter", href: "https://x.com/kikicreativeans" },
		{ label: "Email", href: "mailto:kiki@creativeans.com" },
	],
};

export const articles: Article[] = [
	{
		slug: "designing-quiet-interfaces",
		title: "Designing quiet interfaces",
		date: "2026-11-18",
		readingTime: "4 min read",
		excerpt:
			"Not every screen needs to shout. A few notes on restraint, hierarchy, and letting content lead.",
		tags: ["Design", "Interface"],
		body: [
			{
				type: "paragraph",
				text: "There is a particular kind of interface that stays out of your way. You open it, do the thing you came to do, and leave without ever thinking about the design. That quietness is not an absence of craft — it is the result of a lot of small decisions made carefully.",
			},
			{ type: "heading", text: "Start with the content" },
			{
				type: "paragraph",
				text: "When I begin a page, I try to strip away every element that isn't carrying meaning. Borders, shadows, and color are easy to add later; they are much harder to remove once everyone has grown used to them. What remains first is the hierarchy: what matters most, what comes next, and what can wait.",
			},
			{
				type: "quote",
				text: "Good typography is a form of hospitality. It tells the reader they are expected, not rushed.",
			},
			{ type: "heading", text: "Motion with a reason" },
			{
				type: "paragraph",
				text: "Transitions should explain where something went, not perform for the sake of it. A short fade or a gentle shift is often enough. If an animation makes the reader wait to understand the page, it has already lost.",
			},
			{
				type: "list",
				items: [
					"One clear action per view, whenever possible.",
					"Whitespace is layout, not leftover space.",
					"Use color to signal meaning before using it for decoration.",
				],
			},
			{
				type: "paragraph",
				text: "Quiet doesn't mean plain. It means the personality lives in the details — the rhythm of a line height, the weight of a rule, the pause before a section begins.",
			},
		],
	},
	{
		slug: "notes-on-shipping-small",
		title: "Notes on shipping small",
		date: "2026-09-02",
		readingTime: "3 min read",
		excerpt:
			"A small thing published is worth more than a large thing perfectly imagined.",
		tags: ["Process", "Writing"],
		body: [
			{
				type: "paragraph",
				text: "Every project has a moment where it would be nice to add just one more feature before showing anyone. That moment is usually the one to stop. The scope of a first version is a promise you make to your future self, and it is almost always kinder to keep it short.",
			},
			{ type: "heading", text: "The version you can finish" },
			{
				type: "paragraph",
				text: "I've started writing down a single sentence before building anything: 'This is done when ___.' It sounds almost too simple, but it turns a vague ideal into a real finish line. Once the line is crossed, the feedback that follows is far more useful than another week of guessing.",
			},
			{
				type: "quote",
				text: "Finish something small enough that you can finish the next one too.",
			},
			{
				type: "paragraph",
				text: "Small work compounds. A handful of modest, published projects teaches you more than one ambitious draft that never leaves the folder.",
			},
		],
	},
	{
		slug: "the-web-as-a-garden",
		title: "The web as a garden",
		date: "2026-06-21",
		readingTime: "5 min read",
		excerpt:
			"On personal sites, small corners of the internet, and the pleasure of tending something that is yours.",
		tags: ["Web", "Essays"],
		body: [
			{
				type: "paragraph",
				text: "A personal site is one of the last places on the internet where you can decide the rules entirely yourself. No feed to optimize for, no template you have to obey, no metric deciding which part of you gets seen.",
			},
			{ type: "heading", text: "Room to change" },
			{
				type: "paragraph",
				text: "The best part of owning a small corner like this is that it can grow slowly. A page can be awkward for a while. An old essay can stay up beside a new one. Nothing needs to be finalized before it is published.",
			},
			{
				type: "list",
				items: [
					"Write the thing you wish you could find elsewhere.",
					"Keep the structure simple enough to maintain on a quiet Sunday.",
					"Link out generously — a personal site is also a map of what you admire.",
				],
			},
			{
				type: "paragraph",
				text: "Gardens aren't impressive because they are grand. They're impressive because someone keeps showing up.",
			},
		],
	},
	{
		slug: "a-simple-writing-setup",
		title: "A simple writing setup",
		date: "2026-03-14",
		readingTime: "2 min read",
		excerpt:
			"Plain text, a clear folder, and just enough structure to let an idea become a page.",
		tags: ["Tools", "Writing"],
		body: [
			{
				type: "paragraph",
				text: "Writing tools have a habit of becoming procrastination in disguise. The ideal setup is the one that disappears the moment you start typing.",
			},
			{ type: "heading", text: "Less ceremony" },
			{
				type: "paragraph",
				text: "For this site, each article is just a small block of structured text next to the code that renders it. No database, no publishing queue, no dashboard. If I want to change a sentence, I change a sentence and rebuild.",
			},
			{
				type: "quote",
				text: "The best tool for writing is the one you forget you're using.",
			},
			{
				type: "paragraph",
				text: "That constraint keeps the focus where it belongs: on the words, and on the person reading them.",
			},
		],
	},
];

export const projects: Project[] = [
	{
		name: "Fieldnotes",
		year: "2026",
		description:
			"A distraction-free space for collecting short notes and linking them into an evolving personal map.",
		tags: ["React", "TypeScript", "Local-first"],
	},
	{
		name: "Margin",
		year: "2025",
		description:
			"A tiny reading companion that saves passages and turns them into quiet, weekly digests.",
		tags: ["Web", "Design", "Cloudflare Workers"],
	},
	{
		name: "Index of Small Tools",
		year: "2025",
		description:
			"A curated directory of single-purpose web utilities, built to be fast, browsable, and ad-free.",
		tags: ["Curation", "CSS", "Vite"],
	},
	{
		name: "Paper Trail",
		year: "2024",
		description:
			"An editorial portfolio template with restrained typography and zero runtime dependencies.",
		tags: ["Open source", "Typography"],
	},
];
