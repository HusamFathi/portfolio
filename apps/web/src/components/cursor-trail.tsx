import { useEffect, useState } from "react";

import GlowCursor from "@/components/glow-cursor";

/** A visitor with a mouse or trackpad: something that hovers, and points precisely. */
const POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const root = document.documentElement;

/** The theme's primary color and whether the page is dark, read from the class on <html>. */
function readTheme() {
	return {
		color: getComputedStyle(root).getPropertyValue("--primary").trim(),
		dark: root.classList.contains("dark"),
	};
}

/**
 * A glowing trail behind the mouse, over the whole page: React Bits' GlowCursor (glow-cursor.tsx)
 * in a fixed layer that takes no pointer events. It is drawn in the theme's primary color, and
 * follows the theme toggle.
 *
 * Only visitors with a mouse or trackpad get it, since a finger leaves no cursor to follow, and
 * not those who prefer reduced motion. Everyone else mounts nothing: no canvas, no WebGL context.
 */
export function CursorTrail() {
	const [wanted, setWanted] = useState(false);
	const [theme, setTheme] = useState(readTheme);

	useEffect(() => {
		const pointer = matchMedia(POINTER);
		const reduced = matchMedia(REDUCED_MOTION);
		const sync = () => setWanted(pointer.matches && !reduced.matches);
		sync();
		pointer.addEventListener("change", sync);
		reduced.addEventListener("change", sync);

		// The toggle swaps a class on <html>, which changes --primary (the same watch LightRays has).
		const watch = new MutationObserver(() => setTheme(readTheme()));
		watch.observe(root, { attributes: true, attributeFilter: ["class"] });
		return () => {
			pointer.removeEventListener("change", sync);
			reduced.removeEventListener("change", sync);
			watch.disconnect();
		};
	}, []);

	if (!wanted) return null;
	const light = !theme.dark;
	return (
		<GlowCursor
			aria-hidden
			color={theme.color || undefined}
			// React Bits' defaults (1.3, 3, 1.4, 1.2, 0.8) are a bold trail; these keep it quiet, a
			// faint thread with a short tail and almost no bright head.
			intensity={0.65}
			trailWidth={2}
			linger={0.8}
			glow={0.4}
			hotspot={0.2}
			clickBurst
			theme={light ? "light" : "dark"}
			// The glow is soft, so a canvas past 1.5x the screen's pixels costs fill and shows nothing.
			maxDevicePixelRatio={1.5}
			// The layer itself blends with the page, so the glow adds light to a dark page and tints a
			// light one. Above the splash and the header, below the toasts.
			style={{ mixBlendMode: light ? "normal" : "screen" }}
			className="pointer-events-none fixed inset-0 z-[110] h-auto w-auto print:hidden"
		/>
	);
}
