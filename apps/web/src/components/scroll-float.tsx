import { Fragment, useRef } from "react";

import { gsap } from "@/lib/gsap";
import { useStory } from "@/lib/story";

const root = document.documentElement;

type ScrollFloatProps = {
	text: string;
	/**
	 * "scroll" ties the float to the scroll position, so the heading builds as it comes up the
	 * screen. "load" plays it once, when the page opens: for a heading that is already on screen
	 * (the hero's), where a scrubbed float would only ever show its last frame.
	 */
	when?: "scroll" | "load";
	direction?: "up" | "down";
	/** Seconds each piece takes. A scrubbed float stretches this over the scroll range. */
	duration?: number;
	ease?: string;
	/** ScrollTrigger positions, "<element> <viewport>". Read when `when` is "scroll". */
	scrollStart?: string;
	scrollEnd?: string;
	/** Seconds between one piece starting and the next. */
	stagger?: number;
	/** How far below its line a piece starts, in percent of its height. */
	distance?: number;
	/** How tall a piece is while it rises. It is also narrowed to keep its weight. */
	stretch?: number;
	/** Seconds the float takes to catch up with the scroll. 0 follows it exactly. */
	smoothing?: number;
};

const clamped = (position: string) =>
	position.startsWith("clamp(") ? position : `clamp(${position})`;

/**
 * A heading whose characters float up into place, each rising from below its line and settling
 * from a stretch. This is the "float" effect of React Bits' ScrollFloat, with its defaults except
 * a tighter stagger (0.015s between characters, not 0.03s) and no opacity fade:
 * https://reactbits.dev/text-animations/scroll-float
 *
 * The pieces start below their line, where the word's clip mask (`.float-word`) hides them, so they
 * need no fade to be hidden. A fade would hold the heading under 3:1 for as long as a visitor rests
 * part-way through the reveal; the pieces that show are always at full strength.
 *
 * It fills the heading you put it in, so the page keeps its own element, id and type size:
 *
 *     <h2 className="t-h2"><ScrollFloat text={title} /></h2>
 *
 * Scroll story, like the others (lib/story.ts): the plain text is the finished heading, and the
 * float only hides it while the script runs. Arabic floats a word at a time, because its letters
 * join to their neighbours and would break apart as separate boxes.
 */
export function ScrollFloat({
	text,
	when = "scroll",
	direction = "up",
	duration = 1,
	ease = "back.inOut(2)",
	scrollStart = "center bottom+=50%",
	scrollEnd = "bottom bottom-=40%",
	stagger = 0.015,
	distance = 120,
	stretch = 2.3,
	smoothing = 0,
}: ScrollFloatProps) {
	const words = text.split(" ").filter(Boolean);
	const byChars = !/[؀-ۿ]/.test(text);
	// The text a "load" float has already played for, so a resize across a breakpoint, which
	// rebuilds the story, doesn't play it again. A new language is new text and plays.
	const played = useRef<string | null>(null);

	const ref = useStory<HTMLSpanElement>(({ root: heading, all }) => {
		if (when === "load" && played.current === text) return;
		const pieces = all("[data-float]", heading);
		if (!pieces.length) return;

		const sign = direction === "down" ? -1 : 1;
		const hidden = {
			yPercent: Math.max(0, distance) * sign,
			scaleY: stretch,
			scaleX: stretch > 0 ? stretch ** -0.43 : 1,
			transformOrigin: sign > 0 ? "50% 0%" : "50% 100%",
		};
		// Every piece starts hidden. The tween below also does it, but only for the pieces whose turn
		// has come, so a heading with a stagger would otherwise show its last pieces early.
		gsap.set(pieces, hidden);
		const timeline = gsap.timeline(
			when === "load"
				? { paused: true }
				: {
						scrollTrigger: {
							trigger: heading,
							start: clamped(scrollStart),
							end: clamped(scrollEnd),
							scrub: smoothing > 0 ? smoothing : true,
						},
					},
		);
		timeline.fromTo(pieces, hidden, {
			yPercent: 0,
			scaleY: 1,
			scaleX: 1,
			ease,
			duration,
			// Words are fewer and wider than characters, so they start further apart.
			stagger: byChars ? stagger : stagger * 4,
		});
		if (when === "scroll") return;

		// The load float waits for the opening splash, if this visit has one, and starts as it opens.
		const go = () => {
			played.current = text;
			timeline.play();
		};
		if (root.dataset.splash !== "on") {
			go();
			return;
		}
		const watch = new MutationObserver(() => {
			if (root.dataset.splash === "on") return;
			watch.disconnect();
			go();
		});
		watch.observe(root, { attributes: true, attributeFilter: ["data-splash"] });
		return () => watch.disconnect();
	});

	return (
		<>
			{/* The pieces are for the eyes; the whole text is what a screen reader gets. */}
			<span className="sr-only">{text}</span>
			{/*
			 * Text with no Arabic letters (a project name on the Arabic page) is Latin, so it is laid out
			 * left to right. Split into one box per character inside a right-to-left page, the boxes would
			 * sit right to left and spell the word backwards. It still starts at the page's own edge.
			 */}
			<span
				ref={ref}
				aria-hidden
				dir={byChars ? "ltr" : undefined}
				className={byChars ? "block rtl:text-right" : "block"}
			>
				{words.map((word, i) => (
					// Words can repeat, so the index keeps keys unique.
					<Fragment key={`${i}-${word}`}>
						<span className="float-word">
							{byChars ? (
								Array.from(word).map((char, j) => (
									<span
										// A character can repeat within a word.
										key={`${j}-${char}`}
										data-float
										className="inline-block"
									>
										{char}
									</span>
								))
							) : (
								<span data-float className="inline-block">
									{word}
								</span>
							)}
						</span>
						{i < words.length - 1 && " "}
					</Fragment>
				))}
			</span>
		</>
	);
}
