import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Registered once, here, so every story imports GSAP from this module and never from "gsap".
gsap.registerPlugin(ScrollTrigger, useGSAP);

gsap.defaults({ ease: "power3.out" });

// Phone address bars show and hide while scrolling; that must not re-measure every trigger.
ScrollTrigger.config({ ignoreMobileResize: true });

/*
 * Triggers are measured against the layout at the moment they're made, so they go stale when the
 * page's height changes afterwards. That happens in two ways. Tajawal loads after first paint and
 * reflows every paragraph (`document.fonts.ready` doesn't cover it: it settles at once when no
 * font has started loading yet, so the `loadingdone` event is the one to listen for). And the
 * skills accordion and search results grow and shrink the page. Either way, measure again once
 * the page has settled for a moment.
 */
let timer = 0;
const refreshSoon = () => {
	window.clearTimeout(timer);
	timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
};
document.fonts?.addEventListener("loadingdone", refreshSoon);
document.fonts?.ready.then(refreshSoon);

let height = 0;
new ResizeObserver(() => {
	const next = document.documentElement.scrollHeight;
	// A pin adds its scroll distance to the page when it refreshes; that lands on the same number.
	if (Math.abs(next - height) < 2) return;
	height = next;
	refreshSoon();
}).observe(document.body);

export { gsap, ScrollTrigger, useGSAP };
