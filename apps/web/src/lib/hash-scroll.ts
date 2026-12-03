import { useEffect } from "react";

import { ScrollTrigger } from "@/lib/gsap";

/** How long the page's height has to hold still before it counts as settled. */
const SETTLED_MS = 300;
/** Never wait longer than this for the page to settle, such as on a slow font. */
const GIVE_UP_MS = 4000;
/** How long after arriving, or after the last reflow, to keep the section in place. */
const HOLD_MS = 1500;
/** The longest the whole follow runs, however often the page keeps reflowing. */
const MAX_MS = 8000;

/** Whether this page load's link to a section has been followed or given up on. */
let followed = false;

/** The id the address names, or "" when there is none or it isn't valid. */
function hashId() {
	try {
		return decodeURIComponent(location.hash.slice(1));
	} catch {
		return "";
	}
}

/**
 * Takes a visitor who opens the site with a section in the address (`/#contact`) to that section.
 *
 * The browser's own jump happens before the page has any sections, and the router's retry
 * (a smooth scroll) loses to ScrollTrigger, which scrolls to the top to measure its triggers and
 * then restores the position it had recorded, which is the top. So this waits for the page to
 * settle (the pinned stage adds its height, and fonts reflow every paragraph), measures the
 * triggers once more, and jumps in one step. It keeps the section in place for a moment after
 * that, and gives way as soon as the visitor scrolls or presses a key.
 *
 * Links followed from inside the page are the browser's; this runs for the first load only. The
 * address wins on a reload and on coming back with the back button too: the router's restored
 * position is lost to the same ScrollTrigger reset, and the section the address names beats the top.
 */
export function useScrollToHash() {
	useEffect(() => {
		if (followed) return;
		const target = document.getElementById(hashId());
		if (!target) {
			followed = true;
			return;
		}

		const root = document.documentElement;
		// Where a section's top should end up: below the header, as the CSS sets for every anchor.
		const inset = () =>
			Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
		const go = () =>
			target.scrollIntoView({ behavior: "instant", block: "start" });

		const begin = performance.now();
		let height = root.scrollHeight;
		let stableSince = begin;
		let arrived = 0;
		let frame = 0;

		const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
		const stop = () => {
			cancelAnimationFrame(frame);
			for (const type of inputs) window.removeEventListener(type, finish);
		};
		// The visitor has taken over, or the section is in place for good.
		function finish() {
			followed = true;
			stop();
		}
		for (const type of inputs) {
			window.addEventListener(type, finish, { passive: true });
		}

		const tick = (now: number) => {
			if (!arrived) {
				if (root.scrollHeight !== height) {
					height = root.scrollHeight;
					stableSince = now;
				}
				const settled =
					now - stableSince >= SETTLED_MS && document.fonts.status === "loaded";
				if (settled || now - begin >= GIVE_UP_MS) {
					ScrollTrigger.refresh();
					go();
					target.focus({ preventScroll: true });
					height = root.scrollHeight;
					arrived = now;
				}
			} else {
				// A reflow, such as a late font on a slow device, starts the hold over.
				if (root.scrollHeight !== height) {
					height = root.scrollHeight;
					arrived = now;
				}
				if (now - arrived >= HOLD_MS || now - begin >= MAX_MS) return finish();
				// Put the section back if a reflow moved it, unless the page has no more to scroll.
				const off = Math.abs(target.getBoundingClientRect().top - inset());
				const atEnd =
					window.scrollY >= root.scrollHeight - window.innerHeight - 1;
				if (off > 2 && !atEnd) go();
			}
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);

		// A dev re-run (StrictMode) or leaving the page starts clean, so the link is still followed.
		return stop;
	}, []);
}
