// The shape of the site's content. Each language (profile.ts, profile.ar.ts) fills a `Content`.

export type Locale = "en" | "ar";

export type Link = { label: string; url: string };

export type Profile = {
	name: string;
	greetingName: string;
	title: string;
	headline: string;
	intro: string;
	/** Availability line in the hero; `more` is hidden on small screens. */
	status: { short: string; more: string };
	location: string;
	utcOffset: string;
	timeZone: string;
	email: string;
	phone: string;
	phoneDisplay: string;
	whatsapp: string;
	resume: string;
	photo: string;
	links: Record<"github" | "linkedin" | "fiverr" | "freelancer", string>;
	playAccounts: Link[];
};

export type SectionKey =
	| "work"
	| "experience"
	| "about"
	| "capabilities"
	| "contact";
export type SectionInfo = {
	id: string;
	label: string;
	title: string;
	intro?: string;
};
export type Sections = Record<SectionKey, SectionInfo & { nav: string }>;
export type NavItem = { id: string; label: string };

export type Fact = { label: string; value: string };
export type NowItem = { what: string; where: string; since: string };

export type ArchLayer = { layer: string; nodes: string[]; note?: string };
export type PipeStep = {
	step: string;
	node: string;
	note?: string;
	key?: boolean /* highlight a measured result */;
};
export type Diagram =
	| { type: "layers"; layers: ArchLayer[] }
	| { type: "pipeline"; steps: PipeStep[] };

export type Project = {
	name: string;
	kind: string;
	role: string;
	period: string;
	surfaces: string[];
	summary: string;
	built: string[];
	outcome: string;
	stack: string[];
	diagram: Diagram;
	links: Link[];
};

export type SmallProject = {
	name: string;
	description: string;
	meta: string;
	url?: string;
};

export type Capability = { area: string; lead: string; description: string };
export type ToolGroup = { group: string; primary: string[]; rest: string[] };

export type Job = {
	role: string;
	company: string;
	org: string;
	period: { start: string; end: string; length: string };
	primary: boolean;
	summary: string;
	points: string[];
	tech: string[];
};

export type Education = {
	degree: string;
	school: string;
	year: string;
	certifications: string[];
};

export type ContactChannel = {
	label: string;
	value: string;
	href: string;
	icon: string;
	external: boolean;
};
export type FreelanceProfile = Link & { ariaLabel: string };

type DiagramCaption = {
	label: string;
	note: string;
	ariaLabel: (project: string) => string;
};

/** Words the page itself uses: buttons, labels, captions and messages. */
export type UiText = {
	skipToContent: string;
	primaryNav: string;
	mobileNav: string;
	/** The booking button in the header, the hero and the contact section. */
	bookMeeting: string;
	/** The LinkedIn link in the hero and the contact section. */
	linkedin: string;
	openMenu: string;
	/** The header button that jumps to the skills search. */
	searchSkills: string;
	closeMenu: string;
	changeTheme: string;
	backToTop: string;
	/** Joins list items in running text: ", " in English, "، " in Arabic. */
	listSeparator: string;
	hero: {
		seeWork: string;
		resume: string;
		/** A line under the hero buttons that sends visitors to the skills search. */
		skillsPrompt: string;
		skillsSearch: string;
		portraitAlt: (name: string) => string;
		localTime: string;
		/** Joins the time and the place: "14:05 in Libya". */
		timeIn: string;
		now: string;
		since: string;
		/** Follows the project name under the hero stack. */
		stackCaption: string;
	};
	work: {
		role: string;
		period: string;
		platforms: string;
		whatIBuilt: string;
		stackLabel: (project: string) => string;
		linkLabel: (project: string, site: string) => string;
		alsoShipped: string;
		alsoShippedNote: string;
		playAccounts: string;
		playAccountLabel: (account: string) => string;
		diagram: Record<Diagram["type"], DiagramCaption>;
	};
	about: { atAGlance: string };
	capabilities: {
		fullToolkit: string;
		toolkitSize: (areas: number, tools: number) => string;
		toolkitKey: string;
		search: {
			/** Heading above the search box: it tells the visitor why to use it. */
			title: string;
			hint: string;
			label: string;
			placeholder: string;
			tryLabel: string;
			/** Keywords that return results, offered as one-tap examples. */
			suggestions: string[];
			clear: string;
			/** Announced and shown as the number of matches changes. */
			results: (query: string, matches: number) => string;
			noMatches: (query: string) => string;
			tools: string;
			projects: string;
			roles: string;
		};
	};
	experience: {
		technologies: string;
		education: string;
		/** Precedes the list of certifications, after which the page adds a colon. */
		certification: string;
	};
	contact: {
		whatsapp: string;
		copyEmail: string;
		copied: string;
		copyFailed: string;
		copyFailedHint: string;
		freelanceProfiles: string;
	};
	notFound: { label: string; title: string; home: string };
	/**
	 * The opening splash. idea and launch are its two ends: where the visitor's project starts and
	 * where I take it. promise is the closing line it rests on. enter is the label of the button that
	 * opens the site, which only keyboards and screen readers see. language names the language
	 * picker in its corner, for screen readers.
	 */
	splash: {
		idea: string;
		launch: string;
		promise: string;
		enter: string;
		language: string;
	};
};

/** Everything one language's page shows. */
export type Content = {
	locale: Locale;
	dir: "ltr" | "rtl";
	/** Path of this language's page. */
	path: "/" | "/ar";
	/** The language's name in itself, shown on the switch that leads to it. */
	languageName: string;
	/** The page's title and description meta tags. */
	meta: { title: string; description: string };
	profile: Profile;
	sections: Sections;
	navItems: NavItem[];
	aboutLead: string;
	facts: Fact[];
	now: NowItem[];
	projects: Project[];
	moreWork: SmallProject[];
	coreCapabilities: Capability[];
	toolkit: ToolGroup[];
	experience: Job[];
	education: Education;
	contactChannels: ContactChannel[];
	freelanceProfiles: FreelanceProfile[];
	ui: UiText;
};
