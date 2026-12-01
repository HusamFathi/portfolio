// The Arabic page's content (/ar), translated from profile.ts. Edit both files together.
// Names of products, systems and tools stay in English, as Arabic-speaking engineers write them.
// The name stays in Latin script until its Arabic spelling is confirmed.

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
const toolsNoun: Noun = {
	one: "أداة واحدة",
	two: "أداتان",
	few: "أدوات",
	many: "أداة",
};

/**
 * Keeps a Latin phrase that starts with a number, such as "200 OK", in its own order inside Arabic
 * text. Without the isolate the browser lays it out right to left and shows "OK 200".
 */
const ltr = (text: string) => `⁦${text}⁩`;

const profile: Content["profile"] = {
	name: "Husam Fathi ALQidray",
	greetingName: "Husam Fathi",
	title: "مهندس برمجيات Full-Stack",
	headline: "أبني المنتج كاملًا، من تطبيق Flutter إلى طابور RabbitMQ.",
	intro:
		"تطبيقات Flutter متعددة المنصات على Google Play، وأنظمة خلفية بلغة Django تعمل لحظيًا، وأتمتة قائمة على الذكاء الاصطناعي. أصمّمها وأبنيها وأُبقيها تعمل في بيئة الإنتاج.",
	status: {
		short: "أبحث عن وظيفة بدوام كامل",
		more: " · وأرحّب بالعمل عن بُعد وبدوام جزئي وبالعمل الحر",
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
		title: "منتجان صمّمتهما وبنيتهما وأديرهما بنفسي.",
		intro:
			"يشمل كلٌّ منهما تطبيق الجوال وواجهة الويب والنظام الخلفي والبنية التحتية.",
	},
	experience: {
		id: "experience",
		nav: "الخبرة",
		label: "الخبرة",
		title: `${count(yearsShipping, years)} من إطلاق البرمجيات، في المؤسسات وفي العمل الحر.`,
	},
	about: {
		id: "about",
		nav: "نبذة",
		label: "نبذة",
		title: "أبني برمجيات تعمل في بيئة الإنتاج منذ 2019.",
	},
	capabilities: {
		id: "capabilities",
		nav: "المهارات",
		label: "المهارات",
		title: "أقوى ما لديّ: الجوال والأنظمة الخلفية وأتمتة الذكاء الاصطناعي.",
		intro:
			"أربعة مجالات أعمل فيها كل يوم. وقائمة الأدوات كاملةً مطويّة في الأسفل لمن يريد التفاصيل.",
	},
	contact: {
		id: "contact",
		nav: "تواصل",
		label: "تواصل",
		title: "تبحث عن مهندس تطبيقات جوال أو مهندس Full-Stack؟",
		intro:
			"أبحث عن وظيفة بدوام كامل في تطبيقات الجوال أو الأنظمة الخلفية أو تكامل الذكاء الاصطناعي. وأرحّب أيضًا بالعمل عن بُعد وبدوام جزئي وبالعمل الحر.",
	},
};

export const ar: Content = {
	locale: "ar",
	dir: "rtl",
	path: "/ar",
	languageName: "العربية",
	meta: {
		title: `${profile.name} — ${profile.title}`,
		description: `مهندس برمجيات Full-Stack يبني تطبيقات Flutter وأنظمة Django خلفية تعمل لحظيًا وأتمتة بالذكاء الاصطناعي. ${count(yearsShipping, years)} من إطلاق برمجيات تعمل في بيئة الإنتاج.`,
	},
	profile,
	sections,
	navItems: toNavItems(sections),

	aboutLead: `${count(yearsShipping, years)} من بناء أنظمة الجوال والويب والأنظمة الخلفية وإطلاقها في بيئة الإنتاج، وكثيرًا ما كنت المهندس الوحيد في المشروع.`,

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
			period: "2025 — الآن",
			surfaces: [
				"تطبيق Flutter",
				"صفحة تعريفية على Next.js 15",
				"واجهة API على Django 6.0",
			],
			summary:
				"تحوّل مواد الدراسة إلى تدريب: تصبح ملفات PDF اختبارات اختيار من متعدد يولّدها الذكاء الاصطناعي، تُجدول بالتكرار المتباعد وتُتابع بتحليلات لكل موضوع.",
			built: [
				"خطوط لتحويل ملفات PDF إلى اختبارات ولتوليد أسئلة الاختيار من متعدد بالذكاء الاصطناعي، مع منطق التكرار المتباعد وتحليلات لكل مستخدم حسب الموضوع.",
				"نظام خلفي على Django 6.0 بنمط ASGI مع Channels لميزات WebSocket اللحظية، و Celery و django-celery-beat للإشعارات المجدولة والمهام في الخلفية.",
				"تخزين مؤقت لكل مستخدم في Redis عبر mixin مخصص لعروض DRF العامة، ومعالجة webhooks اشتراكات Adapty بشكل غير متزامن على Celery.",
				"تطبيق Flutter مبني على Clean Architecture و BLoC و GetIt و go_router، مع إزالة الخلفية عبر ML Kit، ودعم تعدد اللغات، و Sentry، وتخزين مؤقت دون اتصال عبر Hive.",
			],
			outcome:
				"منشور على Google Play. تُطلَق المنظومة كاملةً (Django وعامل Celery و beat و Redis و RabbitMQ و Nginx و PostgreSQL) من ملف compose.yaml واحد مع سكربتات نشر آلية.",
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
			period: "2024 — الآن",
			surfaces: ["تطبيق Flutter", "موقع Next.js 16", "نظام خلفي على Django"],
			summary:
				"روبوتات تعمل وفق حملات على فيسبوك وإنستغرام، تستخدم OpenAI GPT للرد على التعليقات ومنشورات الصفحات والرسائل الخاصة لحظيًا عبر Meta Graph API.",
			built: [
				"مستقبِل webhooks عالي الإنتاجية في Django يفصل الاستقبال عن المعالجة ويسلّم الأحداث إلى Celery.",
				"إدارة webhooks عبر Svix، وبنية قائمة على الأحداث فوق Kombu و RabbitMQ لتوزيع المهام على الطوابير.",
				"كيانات نطاق بأسلوب Clean Architecture و DDD (مثل FacebookPageWebhookEventEntity) تعزل بيانات الـ API عن نماذج قاعدة البيانات.",
				"تطبيق Flutter مع BLoC و GetIt و go_router و fpdart، وتخزين مؤقت دون اتصال عبر Hive و Dio، وترجمة ديناميكية، وسجلات Talker لمراقبة الإنتاج.",
			],
			outcome: `يُردّ على webhooks من Meta بالاستجابة ${ltr("200 OK")} في أقل من 50 ميلي ثانية، فتوقفت إعادة المحاولة بسبب انتهاء المهلة. وقلّلت كيانات النطاق الغنية أخطاء التكامل.`,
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
				"تطبيقات متعددة المنصات مبنية على Clean Architecture، أطلقها وأصونها على Google Play.",
		},
		{
			area: "الأنظمة الخلفية",
			lead: "Python و Django",
			description:
				"واجهات API بنمط ASGI مع WebSockets لحظية وطوابير مهام غير متزامنة.",
		},
		{
			area: "الذكاء الاصطناعي والأتمتة",
			lead: "واجهات OpenAI و Meta",
			description:
				"روبوتات تعمل بنماذج GPT، وخطوط لتوليد المحتوى، وأدوات لجمع البيانات والأتمتة.",
		},
		{
			area: "بيئة الإنتاج",
			lead: "النشر والمراقبة",
			description:
				"خدمات في حاويات، ومصادقة، ومدفوعات، ومراقبة في بيئة الإنتاج.",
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
		hireMe: "وظّفني",
		openMenu: "افتح القائمة",
		closeMenu: "أغلق القائمة",
		changeTheme: "غيّر المظهر",
		themes: { light: "فاتح", dark: "داكن", system: "حسب النظام" },
		backToTop: "العودة إلى الأعلى",
		listSeparator: "، ",
		hero: {
			seeWork: "اطّلع على أعمالي",
			resume: "السيرة الذاتية (PDF)",
			portraitAlt: (name) => `صورة ${name}`,
			localTime: "الوقت المحلي",
			timeIn: "في",
			now: "حاليًا",
			since: "منذ",
			stackCaption: "، من العميل إلى البيانات. بنيت كل طبقة فيه بنفسي.",
		},
		work: {
			role: "الدور",
			period: "الفترة",
			platforms: "المنصات",
			whatIBuilt: "ما بنيته",
			stackLabel: (project) => `تقنيات ${project}`,
			linkLabel: (project, site) => `${project} على ${site}`,
			alsoShipped: "أطلقت أيضًا",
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
	},
};
