import { type RefObject, useLayoutEffect, useRef } from "react";

import { useContent } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/*
 * Scroll stories: pieces of the page that play as the visitor scrolls.
 *
 * Every story starts from the finished page. Elements are only moved, clipped or collapsed by
 * GSAP itself (`from` tweens apply before first paint). Words are never faded or dimmed, so text
 * keeps its contrast in every state. A story's script doesn't run at all
 * under `prefers-reduced-motion`, so those visitors, and anyone without JavaScript, get the
 * content in its final form.
 */

export type Story = {
	/** The element the story belongs to. */
	root: HTMLElement;
	/** The page reads right to left. Mirror any horizontal motion. */
	rtl: boolean;
	/** From the `lg` breakpoint, where the layout has room for the larger set pieces. */
	wide: boolean;
	/** Elements matching `selector` inside `within` (the root by default). */
	all: (selector: string, within?: Element) => HTMLElement[];
};

/**
 * Runs `setup` once the element is mounted, when the visitor allows motion, and again when the
 * language or the `wide` breakpoint changes. Everything `setup` creates is reverted on the way
 * out, so it only has to build. It may return a function to undo what GSAP can't, such as a class.
 */
export function useStory<T extends HTMLElement = HTMLElement>(
	setup: (story: Story) => undefined | (() => void),
): RefObject<T | null> {
	const ref = useRef<T>(null);
	const { dir } = useContent();

	useGSAP(
		() => {
			const root = ref.current;
			if (!root) return;
			let mm: gsap.MatchMedia | undefined;
			const build = () => {
				mm = gsap.matchMedia();
				mm.add(
					{
						motion: "(prefers-reduced-motion: no-preference)",
						wide: "(min-width: 1024px)",
					},
					(context) => {
						const { motion, wide } = context.conditions as {
							motion: boolean;
							wide: boolean;
						};
						if (!motion) return;
						return setup({
							root,
							rtl: dir === "rtl",
							wide,
							all: (selector, within = root) =>
								gsap.utils.toArray<HTMLElement>(selector, within),
						});
					},
				);
			};

			// Every story measures the page as it builds, and together they force over a second of
			// layout on a phone, all before the first paint. While the opening splash covers the page
			// nothing behind it is seen, so build after the splash has painted, one story per task.
			// Without a splash (a /#section link) the page shows at once, so build before paint, as
			// the stories rely on.
			if (document.documentElement.dataset.splash !== "on") {
				build();
				return () => mm?.revert();
			}
			let timer = 0;
			const frame = requestAnimationFrame(() => {
				timer = window.setTimeout(build, 0);
			});
			return () => {
				cancelAnimationFrame(frame);
				clearTimeout(timer);
				mm?.revert();
			};
		},
		{ scope: ref, dependencies: [dir], revertOnUpdate: true },
	);

	return ref;
}

/**
 * Eases `targets` up into place the first time `trigger` comes into view. The tween applies its
 * offset at once, so nothing jumps when it plays. It only moves things: it never fades them, because
 * most targets are text, and text at partial opacity sits under 4.5:1 while it fades.
 */
export function rise(
	targets: gsap.TweenTarget,
	trigger: Element,
	vars: gsap.TweenVars = {},
) {
	return gsap.from(targets, {
		y: 28,
		duration: 0.7,
		stagger: 0.07,
		clearProps: "transform",
		...vars,
		scrollTrigger: { trigger, start: "top 90%", once: true },
	});
}

/**
 * Where a scrubbed story should finish: the scroll position at which the whole `element` sits
 * comfortably in view, its bottom about 75% of the way down the screen. A story that ends at the
 * element's own bottom edge reaches its last step only as the element is leaving, so the visitor
 * never sees it finish. The element's top is kept between 10% and 45% of the screen, so a short
 * element still gets a long enough run and a tall one (a phone) never finishes above the top.
 * Returns a function, so ScrollTrigger measures again when the page resizes.
 */
export function endInView(
	element: HTMLElement,
	{ bottom = 0.75 }: { bottom?: number } = {},
) {
	return () => {
		const screen = window.innerHeight;
		const top = Math.min(
			screen * 0.45,
			Math.max(screen * 0.1, screen * bottom - element.offsetHeight),
		);
		return `top ${Math.round(top)}px`;
	};
}

/**
 * Measures every trigger again once the page has settled on a language. The language switch
 * changes the text, and so the height, of every section.
 */
export function useRefreshOnLanguage() {
	const { locale } = useContent();
	// biome-ignore lint/correctness/useExhaustiveDependencies: the locale is the trigger, not a value the effect reads.
	useLayoutEffect(() => {
		const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
		return () => cancelAnimationFrame(frame);
	}, [locale]);
}
