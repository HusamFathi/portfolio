import { type ArchLayer, contents, type Locale } from "@portfolio/content";
import { Link } from "@tanstack/react-router";
import { Fragment, useRef, useState } from "react";

import { useContent } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";

const root = document.documentElement;

/** The keys that scroll a page. The splash keeps the page where it is, so they are held back. */
const scrollKeys = new Set([
	" ",
	"ArrowDown",
	"ArrowUp",
	"PageDown",
	"PageUp",
	"Home",
	"End",
]);
/** The ones that mean "go on", the way scrolling down does, and Enter and Escape with them. */
const openKeys = new Set([
	"Enter",
	"Escape",
	" ",
	"ArrowDown",
	"PageDown",
	"End",
]);

/**
 * The language the visitor left, when they changed language from the splash itself. The other
 * language is another page, so it mounts a splash of its own; this lets that one pick up where the
 * first was, ready and waiting, instead of playing the whole intro again. It clears once a splash
 * has opened.
 */
let leftFrom: Locale | null = null;

/**
 * The opening splash: the hero's promise, "you bring the idea, I carry it all the way to launch",
 * played as the page opens. "Your idea" stands alone on an empty screen. A dot then carries it
 * down a line through the layers of the stack the hero describes, lighting each as it passes, and
 * "Launch day" lands at the other end. A closing line of reassurance and a small scroll cue follow,
 * and it waits there until the visitor opens the site: scrolling down, swiping up, a click or tap
 * anywhere, or Enter, Space or the down arrow all do it. There is no visible button. Keyboards and
 * screen readers get one that shows when it is focused. Focus starts on the dialog and passes to
 * `<main>` as the screen lifts away like a curtain and the hero's own sequence starts underneath
 * it. Asking early, before the intro has finished, plays
 * the rest of it quickly and then opens. A language picker sits in the corner; choosing the other
 * language swaps the page and its splash, which is already waiting.
 *
 * index.html decides whether this visit gets it (not for reduced motion, not for links to a
 * section) and marks the page before first paint; see "The opening splash" in index.css.
 */
export function Splash() {
	// Once it has played, or when this visit skips it, the mark is gone. That also keeps a language
	// switch from playing it again.
	const [open, setOpen] = useState(() => root.dataset.splash === "on");
	return open ? <SplashScreen onDone={() => setOpen(false)} /> : null;
}

function SplashScreen({ onDone }: { onDone: () => void }) {
	const { locale, profile, projects, ui } = useContent();
	const stops: ArchLayer[] =
		projects.flatMap((p) =>
			p.diagram.type === "layers" ? [p.diagram.layers] : [],
		)[0] ?? [];
	const ref = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const screen = ref.current;
			if (!screen) return;
			const q = gsap.utils.selector(screen);
			const rows = q<HTMLElement>("[data-stop]");
			const track = q<HTMLElement>("[data-track]")[0];
			const fill = q<HTMLElement>("[data-fill]")[0];
			const lead = q<HTMLElement>("[data-lead]")[0];
			const inner = q<HTMLElement>("[data-inner]")[0];
			const cta = q<HTMLElement>("[data-cta]")[0];

			// Let the rest of the page start, whatever happens here.
			const release = () => root.removeAttribute("data-splash");
			if (!track || !fill || !lead || !inner || !cta) {
				release();
				onDone();
				return;
			}
			// Held again, in case a dev re-run released it.
			root.dataset.splash = "on";

			// The page behind waits, out of reach of focus and screen readers, until the splash opens.
			const behind = Array.from(
				document.querySelectorAll<HTMLElement>("#app > *"),
			).filter((el) => el !== screen);
			const setBehind = (inert: boolean) => {
				for (const el of behind) el.inert = inert;
			};
			setBehind(true);
			const open = () => {
				setBehind(false);
				release();
			};

			let height = track.offsetHeight;
			const setFill = gsap.quickSetter(fill, "scaleY");
			const setLead = gsap.quickSetter(lead, "y", "px");
			// The dot's progress down the line, 0 to 1: it drives the line, the dot and which stops are lit.
			const paint = (v: number) => {
				setFill(v);
				setLead(v * height);
				rows.forEach((row, i) => {
					row.classList.toggle("is-lit", v >= (i + 0.5) / rows.length - 0.001);
				});
			};
			gsap.set(fill, { scaleY: 0, transformOrigin: "50% 0%" });
			gsap.set(screen, { clipPath: "inset(0% 0% 0% 0%)" });

			// The intro plays to "ready" and waits; asking to go on starts the lift.
			let phase: "intro" | "ready" | "leaving" = "intro";
			let asked = false;
			const leave = () => {
				if (phase === "leaving") return;
				phase = "leaving";
				outro.play();
			};
			const ask = () => {
				asked = true;
				if (phase === "ready") leave();
				else if (phase === "intro") intro.timeScale(3);
			};

			const carry = { v: 0 };
			// The line changes length when the type loads, such as the Arabic face after a language
			// change, so the dot is measured again and put back on it.
			const measure = new ResizeObserver(() => {
				height = track.offsetHeight;
				paint(carry.v);
			});
			measure.observe(track);
			const intro = gsap.timeline({
				paused: true,
				onComplete: () => {
					phase = "ready";
					if (asked) leave();
				},
			});
			intro
				.from(q("[data-name]"), { opacity: 0, y: 8, duration: 0.4 }, 0)
				.from(q("[data-lang]"), { opacity: 0, duration: 0.5 }, 0.4)
				.from(
					q("[data-idea]"),
					{
						opacity: 0,
						yPercent: 35,
						filter: "blur(14px)",
						duration: 0.6,
						clearProps: "filter",
					},
					0.1,
				)
				.from(q("[data-base]"), { opacity: 0, duration: 0.3 }, 0.25)
				.from(rows, { opacity: 0, duration: 0.3, stagger: 0.05 }, 0.3)
				.from(
					q("[data-dot]"),
					{ scale: 0, duration: 0.35, stagger: 0.05, ease: "back.out(2)" },
					0.3,
				)
				.from(lead, { opacity: 0, scale: 0, duration: 0.25 }, 0.45)
				// The carry.
				.to(
					carry,
					{
						v: 1,
						duration: 0.8,
						ease: "power2.inOut",
						onUpdate: () => paint(carry.v),
					},
					0.5,
				)
				.from(
					q("[data-launch]"),
					{
						opacity: 0,
						yPercent: 40,
						filter: "blur(14px)",
						duration: 0.5,
						clearProps: "filter",
					},
					1.2,
				)
				// The closing line comes in last, and its button stays hidden (and out of the tab order) until then.
				.from(cta, { autoAlpha: 0, y: 14, duration: 0.5 }, 1.7);

			// Lift-off: the content rises and the screen retracts upward, revealing the hero from the
			// bottom. The hero's sequence starts while the curtain is still going.
			const outro = gsap.timeline({
				paused: true,
				onComplete: () => {
					leftFrom = null;
					open();
					// Focus is on the splash, which is about to leave the page. Hand it to the page's content
					// first, so keyboard and screen reader users carry on from the hero and not from nowhere.
					const main = document.getElementById("main");
					if (main && screen.contains(document.activeElement)) {
						main.focus({ preventScroll: true });
					}
					onDone();
				},
			});
			outro
				.to(
					q("[data-lang]"),
					{ opacity: 0, duration: 0.3, ease: "power2.in" },
					0,
				)
				.to(
					[inner, cta],
					{ y: -56, opacity: 0, duration: 0.4, ease: "power2.in" },
					0,
				)
				.to(
					screen,
					{
						clipPath: "inset(0% 0% 100% 0%)",
						duration: 0.7,
						ease: "power4.inOut",
					},
					0.05,
				)
				.call(open, [], 0.25);

			// Start once the type is in, so the two big words don't change face halfway through.
			// Never wait long: a slow network gets the splash in a fallback face rather than a late one.
			let alive = true;
			// Changed language from the splash: the intro has been seen, so this one starts where that one
			// stood, with its words in place.
			if (leftFrom !== null && leftFrom !== locale) {
				intro.progress(1, false);
				gsap.from([inner, cta, ...q("[data-lang]")], {
					opacity: 0,
					duration: 0.35,
					ease: "power1.out",
				});
			}
			// Focus starts on the dialog, so a screen reader announces it by name and the first Tab lands
			// inside it. After a language change this also brings back the focus that went with the old page.
			screen.focus({ preventScroll: true });
			const sample = `${ui.splash.idea} ${ui.splash.launch} ${ui.splash.promise} ${ui.splash.enter} ${stops.map((s) => s.layer).join(" ")}`;
			Promise.race([
				Promise.all([
					document.fonts.load("800 1em Tajawal", sample),
					document.fonts.load("400 1em Tajawal", sample),
				]),
				new Promise((resolve) => setTimeout(resolve, 900)),
			]).then(() => {
				if (alive && phase === "intro") intro.play();
			});

			// Ways in: a click or tap, scrolling down, swiping up, and the keys that scroll down. The page
			// stays put meanwhile. Its scrollbar stays too (index.css hides it) so that nothing moves
			// when the splash lifts, which is why the scrolling is held back here and not with overflow.
			let touchStart = 0;
			// The language picker is for choosing a language, not for going on.
			const inPicker = (e: Event) =>
				e.target instanceof Element && !!e.target.closest("[data-lang]");
			const onClick = (e: MouseEvent) => {
				if (!inPicker(e)) ask();
			};
			const onWheel = (e: WheelEvent) => {
				if (e.ctrlKey) return; // browser zoom
				e.preventDefault();
				if (e.deltaY > 0) ask();
			};
			const onTouchStart = (e: TouchEvent) => {
				touchStart = e.touches[0]?.clientY ?? 0;
			};
			const onTouchMove = (e: TouchEvent) => {
				const y = e.touches[0]?.clientY ?? touchStart;
				if (touchStart - y > 24) ask();
			};
			const onKeyDown = (e: KeyboardEvent) => {
				if (e.altKey || e.ctrlKey || e.metaKey) return;
				// Enter on the focused language link follows the link; it doesn't open the site.
				if (inPicker(e) && (e.key === "Enter" || e.key === " ")) return;
				if (scrollKeys.has(e.key)) e.preventDefault();
				if (!e.repeat && openKeys.has(e.key)) ask();
			};
			// Whatever else moves the page, such as dragging the scrollbar, is put back.
			const onScroll = () => {
				if (window.scrollY) window.scrollTo(0, 0);
			};
			screen.addEventListener("click", onClick);
			window.addEventListener("wheel", onWheel, { passive: false });
			window.addEventListener("touchstart", onTouchStart, { passive: true });
			window.addEventListener("touchmove", onTouchMove, { passive: true });
			window.addEventListener("keydown", onKeyDown);
			window.addEventListener("scroll", onScroll, { passive: true });

			return () => {
				alive = false;
				measure.disconnect();
				screen.removeEventListener("click", onClick);
				window.removeEventListener("wheel", onWheel);
				window.removeEventListener("touchstart", onTouchStart);
				window.removeEventListener("touchmove", onTouchMove);
				window.removeEventListener("keydown", onKeyDown);
				window.removeEventListener("scroll", onScroll);
				open();
			};
		},
		{ scope: ref },
	);

	return (
		<div
			ref={ref}
			role="dialog"
			aria-modal="true"
			aria-label={profile.name}
			tabIndex={-1}
			className="splash-screen bg-background fixed inset-0 z-[100] flex cursor-pointer touch-none flex-col items-center justify-center overscroll-contain outline-none"
		>
			{/* Both languages, each named in itself. The current one is plain text; the other is the link. */}
			<nav
				data-lang
				aria-label={ui.splash.language}
				className="absolute end-2 top-2 flex items-center sm:end-5 sm:top-4"
			>
				{[contents.en, contents.ar].map((c, i) => (
					<Fragment key={c.locale}>
						{i > 0 && (
							<span aria-hidden className="bg-border-strong h-3.5 w-px" />
						)}
						{c.locale === locale ? (
							<span
								lang={c.locale}
								aria-current="true"
								className="text-foreground inline-flex h-11 items-center px-3 text-sm font-medium"
							>
								{c.languageName}
							</span>
						) : (
							<Link
								to={c.path}
								lang={c.locale}
								hrefLang={c.locale}
								onClick={() => {
									leftFrom = locale;
								}}
								className="text-muted-foreground hover:text-foreground inline-flex h-11 items-center px-3 text-sm underline-offset-4 hover:underline"
							>
								{c.languageName}
							</Link>
						)}
					</Fragment>
				))}
			</nav>

			{/* The animation is for the eyes; the dialog's name, its closing line and its button are what is read out. */}
			<div
				data-inner
				aria-hidden
				className="flex h-[min(36rem,66svh)] w-[min(34rem,92vw)] flex-col items-center"
			>
				<p data-name className="t-label">
					{profile.name}
				</p>
				<p data-idea className="t-splash mt-4 whitespace-nowrap">
					{ui.splash.idea}
				</p>

				<div data-track className="relative my-5 w-full flex-1">
					<span
						data-base
						className="bg-border-strong absolute inset-x-0 inset-y-0 mx-auto w-px"
					/>
					<span
						data-fill
						className="bg-primary absolute inset-x-0 inset-y-0 mx-auto w-px"
					/>
					{stops.map((s, i) => (
						<span
							key={s.layer}
							data-stop
							className="splash-stop absolute inset-x-0 grid h-4 grid-cols-[1fr_auto_1fr] items-center gap-x-4"
							style={{
								top: `calc(${((i + 0.5) / stops.length) * 100}% - 0.5rem)`,
							}}
						>
							<span
								data-dot
								className="splash-dot border-border-strong bg-background col-start-2 row-start-1 size-2.5 rounded-full border"
							/>
							{/* Names alternate sides of the line: the end side first, the start side next. */}
							<span
								className={
									i % 2 === 0
										? "splash-label t-label col-start-3 row-start-1"
										: "splash-label t-label col-start-1 row-start-1 text-end"
								}
							>
								{s.layer}
							</span>
						</span>
					))}
					<span
						data-lead
						className="bg-primary absolute inset-x-0 -top-1.5 mx-auto size-3 rounded-full shadow-[0_0_24px_var(--primary)]"
					/>
				</div>

				<p data-launch className="t-splash text-primary whitespace-nowrap">
					{ui.splash.launch}
				</p>
			</div>

			<div data-cta className="mt-8 flex flex-col items-center gap-5">
				<p className="t-lead text-foreground max-w-[min(26rem,86vw)] text-center text-balance">
					{ui.splash.promise}
				</p>
				<span aria-hidden className="splash-cue" />
				{/* For keyboards and screen readers, which can't see the cue: the way in as a button that shows only while it has focus. */}
				<button
					type="button"
					className="t-label hover:text-foreground focus-visible:text-foreground sr-only underline underline-offset-4 outline-none focus-visible:not-sr-only"
				>
					{ui.splash.enter}
				</button>
			</div>
		</div>
	);
}
