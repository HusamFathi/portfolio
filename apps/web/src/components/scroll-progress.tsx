import { gsap } from "@/lib/gsap";
import { useStory } from "@/lib/story";

/**
 * A line along the header's lower edge that draws as the visitor scrolls: the page as one
 * journey, from the first line to the contact section. It grows from the reading start, so
 * it runs right to left in Arabic. Hidden when the visitor prefers reduced motion.
 */
export function ScrollProgress() {
	const ref = useStory<HTMLDivElement>(({ root, rtl }) => {
		gsap.fromTo(
			root,
			{ scaleX: 0, transformOrigin: rtl ? "100% 50%" : "0% 50%" },
			{
				scaleX: 1,
				ease: "none",
				scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
			},
		);
	});
	return (
		<div
			ref={ref}
			aria-hidden
			className="bg-primary pointer-events-none absolute inset-x-0 -bottom-px h-0.5 motion-reduce:hidden"
		/>
	);
}
