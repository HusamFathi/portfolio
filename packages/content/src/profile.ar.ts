// The Arabic page's content (/ar), translated from profile.ts. Edit both files together.
// Names of products, systems and tools stay in English, as Arabic-speaking engineers write them.

import {
	contact,
	jobTech,
	links,
	playAccounts,
	projectLinks,
	stacks,
	toNavItems,
	tools,
	yearsShipping,
} from "./shared";
import type { Content, Sections } from "./types";

type Noun = {
	/** The phrase for one, e.g. "سنة واحدة". */
	one: string;
	/** The dual, e.g. "سنتان". */
	two: string;
	/** The plural used after 3 to 10, e.g. "سنوات". */
	few: string;
	/** The singular used after 11 to 99, e.g. "سنة". */
	many: string;
};

/** A number with its noun in the form Arabic grammar asks for: "7 سنوات", "11 مجالًا", "67 أداة". */
function count(n: number, noun: Noun) {
	if (n === 1) return noun.one;
	if (n === 2) return noun.two;
	const lastTwo = n % 100;
	return `${n} ${lastTwo >= 3 && lastTwo <= 10 ? noun.few : noun.many}`;
}

const years: Noun = {
	one: "سنة واحدة",
	two: "سنتان",
	few: "سنوات",
	many: "سنة",
};
const areas: Noun = {
	one: "مجال واحد",
	two: "مجالان",
	few: "مجالات",
	many: "مجالًا",
};
const matchesNoun: Noun = {
	one: "نتيجة واحدة",
	two: "نتيجتان",
	few: "نتائج",
	many: "نتيجة",
};
const toolsNoun: Noun = {
	one: "أداة واحدة",
	two: "أداتان",
	few: "أدوات",
	many: "أداة",
};

const profile: Content["profile"] = {
	name: "حسام فتحي القدراي",
	greetingName: "حسام فتحي",
	title: "مهندس برمجيات Full-Stack",
	headline: "عليك الفكرة، وعليّ الباقي حتى يوم الإطلاق.",
	intro:
		"لن تضطر إلى ملاحقتي لتعرف أين وصل العمل، ولن تتساءل إن كان تطبيقك سيكتمل يومًا. أبني التطبيق كاملًا بنفسي، وأشرح لك كل خطوة بكلمات بسيطة، وأُبقيه يعمل بعد إطلاقه.",
	status: {
		short: "أستقبل مشاريع جديدة",
		more: " · بدوام كامل أو جزئي، عن بُعد أو بالعمل الحر",
	},
	location: "ليبيا",
	...contact,
	links,
	playAccounts,
};

const sections: Sections = {
	work: {
		id: "work",
		nav: "الأعمال",
		label: "أعمال مختارة",
		title: "منتجان بنيتهما وحدي، وما زلت أرعاهما.",
		intro:
			"لكلٍّ منهما تطبيق جوال وموقع ويب وخوادم تعمل خلفهما. وسيحظى مشروعك بالمثل: شخص واحد يتولّى كل ذلك.",
	},
	experience: {
		id: "experience",
		nav: "الخبرة",
		label: "الخبرة",
		title: `${count(yearsShipping, years)} من إتمام ما أبدؤه، في المؤسسات وفي العمل الحر.`,
	},
	about: {
		id: "about",
		nav: "نبذة",
		label: "نبذة",
		title: "أبني تطبيقات يعتمد عليها الناس منذ 2019.",
	},
	capabilities: {
		id: "capabilities",
		nav: "المهارات",
		label: "المهارات",
		title: "ما يمكنني أن أحمله عنك.",
		intro:
			"أربعة مجالات يمكنك أن تسلّمني إياها وتطمئن. وقائمة الأدوات كاملةً مطويّة في الأسفل لمن يريد التفاصيل.",
	},
	contact: {
		id: "contact",
		nav: "تواصل",
		label: "تواصل",
		title: "حدّثني عن الفكرة التي لا تفارق ذهنك.",
		intro:
			"أيًّا كانت مرحلتها اليوم، سأخبرك بصدق بما يلزم لإطلاقها. احجز مكالمة أو راسلني. أتولى أعمال تطبيقات الجوال والأنظمة الخلفية وتكامل الذكاء الاصطناعي، بدوام كامل أو جزئي، عن بُعد أو بالعمل الحر.",
	},
};

export const ar: Content = {
	locale: "ar",
	dir: "rtl",
	path: "/ar",
	languageName: "العربية",
	meta: {
		title: `${profile.name} - ${profile.title}`,
		description: `مهندس برمجيات Full-Stack يحمل تطبيقك من الفكرة إلى الإطلاق، ثم يُبقيه يعمل. ${count(yearsShipping, years)} من العمل على Flutter و Django والذكاء الاصطناعي، بتقييم خمس نجوم من العملاء.`,
	},
	profile,
	sections,
	navItems: toNavItems(sections),

	aboutLead: `${count(yearsShipping, years)} أحمل فيها التطبيقات من الفكرة الأولى حتى نشرها في المتجر، وكثيرًا ما كنت المهندس الوحيد في المشروع، وأحرص على أن يعرف العملاء غير التقنيين دائمًا ما يجري.`,

	facts: [
		{ label: "الخبرة", value: `${count(yearsShipping, years)}، منذ 2019` },
		{ label: "Google Play", value: "تطبيقات منشورة عبر 3 حسابات مطوّر" },
		{ label: "العمل الحر", value: "تقييم 5 نجوم على Fiverr و Freelancer.com" },
		{ label: "المصادر المفتوحة", value: "14 مستودعًا عامًا على GitHub" },
		{ label: "اللغات", value: "العربية (اللغة الأم)، الإنجليزية (بطلاقة)" },
	],

	now: [
		{
			what: "مطوّر تطبيقات الجوال الرئيسي",
			where: "مؤسسة الخدمات الإعلامية · مجلس النواب الليبي",
			since: "2022",
		},
		{
			what: "أبني Skillably",
			where: "منصة تعلّم بالذكاء الاصطناعي",
			since: "2025",
		},
		{
			what: "أبني Autobots",
			where: "أتمتة وسائل التواصل الاجتماعي",
			since: "2024",
		},
	],

	projects: [
		{
			name: "Skillably",
			kind: "منصة تعلّم مدعومة بالذكاء الاصطناعي",
			role: "مطوّر Full-Stack منفرد",
			period: "2025 - الآن",
			surfaces: [
				"تطبيق Flutter",
				"صفحة تعريفية على Next.js 15",
				"واجهة API على Django 6.0",
			],
			summary:
				"تساعد المتعلّمين على تذكّر ما يدرسونه: تصبح ملفات PDF الخاصة بهم اختبارات يكتبها الذكاء الاصطناعي وتعود إليهم قبيل أن ينسوا، ويرون المواضيع التي ما زالت تحتاج إلى مراجعة.",
			built: [
				"خطوط لتحويل ملفات PDF إلى اختبارات ولتوليد أسئلة الاختيار من متعدد بالذكاء الاصطناعي، مع منطق التكرار المتباعد وتحليلات لكل مستخدم حسب الموضوع.",
				"نظام خلفي على Django 6.0 بنمط ASGI مع Channels لميزات WebSocket اللحظية، و Celery و django-celery-beat للإشعارات المجدولة والمهام في الخلفية.",
				"تخزين مؤقت لكل مستخدم في Redis عبر mixin مخصص لعروض DRF العامة، ومعالجة webhooks اشتراكات Adapty بشكل غير متزامن على Celery.",
				"تطبيق Flutter مبني على Clean Architecture و BLoC و GetIt و go_router، مع إزالة الخلفية عبر ML Kit، ودعم تعدد اللغات، و Sentry، وتخزين مؤقت دون اتصال عبر Hive.",
			],
			outcome:
				"منشور على Google Play. تعمل المنظومة كاملةً (Django و Celery و Redis و RabbitMQ و Nginx و PostgreSQL) من ملف compose.yaml واحد مع سكربتات نشر آلية، فيصبح إصدار أي تحديث أمرًا روتينيًا.",
			stack: stacks.skillably,
			diagram: {
				type: "layers",
				layers: [
					{ layer: "العميل", nodes: ["Flutter app", "Next.js 15 web"] },
					{ layer: "البوابة", nodes: ["Nginx"] },
					{
						layer: "الخادم",
						nodes: ["Django 6.0 ASGI", "DRF", "Channels / WS"],
					},
					{
						layer: "المهام",
						nodes: ["Celery worker + beat", "RabbitMQ"],
						note: "webhooks من Adapty",
					},
					{ layer: "البيانات", nodes: ["PostgreSQL", "Redis cache"] },
				],
			},
			links: projectLinks.skillably,
		},
		{
			name: "Autobots",
			kind: "منصة لأتمتة وسائل التواصل الاجتماعي",
			role: "مطوّر Full-Stack منفرد",
			period: "2024 - الآن",
			surfaces: ["تطبيق Flutter", "موقع Next.js 16", "نظام خلفي على Django"],
			summary:
				"كي لا يبقى أي عميل على فيسبوك أو إنستغرام بانتظار رد: روبوتات تعمل وفق حملات وترد على التعليقات والمنشورات والرسائل الخاصة لحظيًا، بردود يكتبها OpenAI GPT.",
			built: [
				"مستقبِل webhooks عالي الإنتاجية في Django يفصل الاستقبال عن المعالجة ويسلّم الأحداث إلى Celery.",
				"إدارة webhooks عبر Svix، وبنية قائمة على الأحداث فوق Kombu و RabbitMQ لتوزيع المهام على الطوابير.",
				"كيانات نطاق بأسلوب Clean Architecture و DDD (مثل FacebookPageWebhookEventEntity) تعزل بيانات الـ API عن نماذج قاعدة البيانات.",
				"تطبيق Flutter مع BLoC و GetIt و go_router و fpdart، وتخزين مؤقت دون اتصال عبر Hive و Dio، وترجمة ديناميكية، وسجلات Talker لمراقبة الإنتاج.",
			],
			outcome:
				"يُؤكَّد استلام كل ما ترسله Meta في أقل من 50 ميلي ثانية، فلا تنتهي مهلة أي طلب ولا يُرسَل شيء مرتين. كما قلّل فصل بيانات Meta عن نماذج التطبيق نفسه أخطاء التكامل.",
			stack: stacks.autobots,
			diagram: {
				type: "pipeline",
				steps: [
					{ step: "الحدث", node: "Meta webhook" },
					{
						step: "الاستقبال",
						node: "Django receiver",
						note: "200 OK < 50 ms",
						key: true,
					},
					{ step: "الطابور", node: "RabbitMQ", note: "عبر Kombu" },
					{ step: "المعالجة", node: "Celery worker" },
					{ step: "التوليد", node: "OpenAI GPT" },
					{ step: "الرد", node: "Graph API reply" },
				],
			},
			links: projectLinks.autobots,
		},
	],

	moreWork: [
		{
			name: "BG Remover Offline",
			description:
				"يزيل خلفيات الصور على الجهاز نفسه باستخدام Google ML Kit، فيعمل دون اتصال بالإنترنت.",
			meta: "Google Play · Atheerio",
			url: "https://play.google.com/store/apps/details?id=com.atheerio.media_tools",
		},
		{
			name: "Etar: Video to Images",
			description:
				"يستخرج إطارات عالية الجودة من مقاطع الفيديو، ثم يتيح تعديلها ومشاركتها.",
			meta: "Google Play · Atheer-io",
			url: "https://play.google.com/store/apps/dev?id=7723910534564217209",
		},
	],

	coreCapabilities: [
		{
			area: "الجوال",
			lead: "Flutter و Dart",
			description:
				"تطبيقات متعددة المنصات مبنية لتكبر معك، أنشرها على Google Play وأحافظ على التزامها بسياساته.",
		},
		{
			area: "الأنظمة الخلفية",
			lead: "Python و Django",
			description:
				"خوادم تبقى سريعة حين يزدحم تطبيقك، مع تحديثات لحظية تصل إلى مستخدميك.",
		},
		{
			area: "الذكاء الاصطناعي والأتمتة",
			lead: "واجهات OpenAI و Meta",
			description:
				"روبوتات ترد على عملائك في أي ساعة، وأدوات تنجز عنك العمل المتكرر.",
		},
		{
			area: "بيئة الإنتاج",
			lead: "النشر والمراقبة",
			description:
				"تسجيل الدخول والمدفوعات، ومراقبة تكشف المشكلات قبل أن تتحول إلى تقييمات سيئة.",
		},
	],

	toolkit: [
		{ group: "لغات البرمجة", ...tools.languages },
		{ group: "الجوال", ...tools.mobile },
		{ group: "الأنظمة الخلفية", ...tools.backend },
		{ group: "المهام غير المتزامنة والطوابير", ...tools.queues },
		{ group: "الذكاء الاصطناعي والأتمتة", ...tools.ai },
		{ group: "واجهات الويب", ...tools.web },
		{ group: "الواجهات البرمجية والتكاملات", ...tools.integrations },
		{ group: "المصادقة والأمان", ...tools.auth },
		{ group: "المراقبة", ...tools.observability },
		{ group: "DevOps", ...tools.devops },
		{ group: "الاختبارات", ...tools.testing },
	],

	experience: [
		{
			role: "مطوّر برمجيات الجوال الرئيسي",
			company: "مؤسسة الخدمات الإعلامية",
			org: "مجلس النواب الليبي",
			period: { start: "2022", end: "الآن", length: count(4, years) },
			primary: true,
			summary:
				"المطوّر الوحيد لتطبيقات المؤسسة المنشورة على Google Play (MSF-HoR)، ومسؤول عن كل شيء من البنية حتى صفحة المتجر.",
			points: [
				"أقود تطوير تطبيقات الجوال من البداية إلى النهاية: البنية والميزات وتصميم الواجهة وتجربة المستخدم والإصدارات وإدارة Google Play.",
				"أدخلت Clean Architecture مع BLoC في كل مشاريع Flutter لتسهيل صيانة التطبيقات وتوسيعها.",
				"دمجت Firebase (Auth و Firestore و FCM) واشتراكات RevenueCat و Adapty وتسجيل الدخول عبر Google OAuth.",
				"صمّمت الهوية البصرية لكل التطبيقات التي أديرها وجدّدتها: الأيقونات وشاشات البداية والعلامة التجارية.",
				"أدير الامتثال لسياسات Google Play واستراتيجية الكلمات المفتاحية (ASO) وتحسين صفحات المتجر.",
			],
			tech: jobTech.msf,
		},
		{
			role: "مهندس برمجيات مستقل",
			company: "Fiverr و Freelancer.com",
			org: "hussam_f · HussamF132",
			period: { start: "2019", end: "الآن", length: count(7, years) },
			primary: false,
			summary:
				"تقييم خمس نجوم باستمرار على المنصتين، لجودة العمل والتسليم في الموعد.",
			points: [
				"بنيت تطبيقات Flutter متعددة المنصات مع Firebase وواجهات REST و Clean Architecture لعملاء من قطاعات مختلفة.",
				"طوّرت بلغة Python أدوات أتمتة بالذكاء الاصطناعي وأدوات لجمع البيانات من الويب وروبوتات تعمل بـ OpenAI.",
				"رافقت عملاء غير تقنيين في تحديد نطاق المشروع واكتشاف المتطلبات وحتى التسليم، بأسلوب يقوم على الإرشاد أولًا.",
			],
			tech: jobTech.freelance,
		},
	],

	education: {
		degree: "بكالوريوس الهندسة الكهربائية والاتصالات",
		school: "جامعة بنغازي",
		year: "2021",
		certifications: ["Flutter و Dart على Udemy"],
	},

	contactChannels: [
		{
			label: "LinkedIn",
			value: "husam-f-alqidray",
			href: links.linkedin,
			icon: "↗",
			external: true,
		},
		{
			label: "السيرة الذاتية",
			value: "PDF بالإنجليزية، 2026",
			href: contact.resume,
			icon: "↓",
			external: true,
		},
		{
			label: "GitHub",
			value: "HusamFathi",
			href: links.github,
			icon: "↗",
			external: true,
		},
		{
			label: "الهاتف",
			value: contact.phoneDisplay,
			href: `tel:${contact.phone}`,
			icon: "",
			external: false,
		},
	],

	freelanceProfiles: [
		{ label: "Fiverr", url: links.fiverr, ariaLabel: "ملفي على Fiverr" },
		{
			label: "Freelancer.com",
			url: links.freelancer,
			ariaLabel: "ملفي على Freelancer.com",
		},
	],

	ui: {
		skipToContent: "انتقل إلى المحتوى",
		primaryNav: "التنقل الرئيسي",
		mobileNav: "قائمة التنقل",
		bookMeeting: "احجز اجتماعًا",
		openMenu: "افتح القائمة",
		searchSkills: "ابحث في المهارات",
		closeMenu: "أغلق القائمة",
		changeTheme: "غيّر المظهر",
		backToTop: "العودة إلى الأعلى",
		listSeparator: "، ",
		hero: {
			skillsPrompt: "تبحث عن مهارة محددة؟",
			skillsSearch: "ابحث في مهاراتي",
			seeWork: "اطّلع على أعمالي",
			resume: "السيرة الذاتية (PDF)",
			portraitAlt: (name) => `صورة ${name}`,
			localTime: "الوقت المحلي",
			timeIn: "في",
			now: "حاليًا",
			since: "منذ",
			stackCaption:
				"، من التطبيق إلى قاعدة البيانات. بنيت كل طبقة فيه بنفسي، فهناك شخص واحد تسأله عن أي جزء منه.",
		},
		work: {
			role: "الدور",
			period: "الفترة",
			platforms: "المنصات",
			whatIBuilt: "ما بنيته",
			stackLabel: (project) => `تقنيات ${project}`,
			linkLabel: (project, site) => `${project} على ${site}`,
			alsoShipped: "بنيت أيضًا",
			alsoShippedNote: "تطبيقات أصغر على Google Play.",
			playAccounts: "حسابات المطوّر على Google Play",
			playAccountLabel: (account) => `${account} على Google Play`,
			diagram: {
				layers: {
					label: "البنية",
					note: "مسار الطلب من الأعلى إلى الأسفل",
					ariaLabel: (project) => `بنية ${project}`,
				},
				pipeline: {
					label: "مسار الأحداث",
					note: "لكل حدث وارد",
					ariaLabel: (project) => `مسار الأحداث في ${project}`,
				},
			},
		},
		about: { atAGlance: "لمحة سريعة" },
		capabilities: {
			fullToolkit: "كل الأدوات",
			toolkitSize: (a, t) => `${count(a, areas)}، ${count(t, toolsNoun)}`,
			toolkitKey: "الأدوات الأساسية مظلّلة، والمساندة محاطة بإطار.",
			search: {
				title: "تبحث عن شيء محدد؟",
				hint: "لا داعي للتمرير. اكتب أداة أو كلمة مفتاحية لترى كل مشروع ووظيفة استخدمتها فيها.",
				label: "ابحث في مهاراتي",
				placeholder: "ابحث عن أداة أو كلمة",
				tryLabel: "جرّب",
				suggestions: ["Flutter", "Celery", "Stripe", "Firebase"],
				clear: "مسح البحث",
				results: (q, n) => `${count(n, matchesNoun)} عن «${q}»`,
				noMatches: (q) => `لا شيء يطابق «${q}». جرّب كلمة أعمّ، مثل لغة أو منصّة.`,
				tools: "الأدوات",
				projects: "المشاريع التي استخدمتها",
				roles: "الوظائف التي استخدمتها",
			},
		},
		experience: {
			technologies: "التقنيات",
			education: "التعليم",
			certification: "الشهادات",
		},
		contact: {
			whatsapp: "واتساب",
			copyEmail: "انسخ البريد الإلكتروني",
			copied: "نُسخ البريد الإلكتروني",
			copyFailed: "تعذّر نسخ البريد الإلكتروني",
			copyFailedHint: "حدّد العنوان وانسخه بنفسك.",
			freelanceProfiles: "منصات العمل الحر",
		},
		notFound: {
			label: "الصفحة غير موجودة",
			title: "لا يوجد شيء على هذا العنوان.",
			home: "اذهب إلى الصفحة الرئيسية",
		},
		splash: {
			idea: "فكرتك",
			launch: "يوم الإطلاق",
			promise: "لن تحمل فكرتك وحدك.",
			enter: "افتح الموقع",
			language: "اللغة",
		},
	},
};
