import { getCalApi } from "@calcom/embed-react";
import { buttonVariants } from "@portfolio/ui/components/button";
import { cn } from "@portfolio/ui/lib/utils";
import { useEffect, useRef } from "react";

import { useTheme } from "@/components/theme-provider";
import { booking } from "@/lib/booking";
import { useContent } from "@/lib/content";

/**
 * Opens the Cal.com booking calendar in a popup, so the visitor stays on the site. If the embed
 * script is blocked or hasn't loaded yet, the click opens the booking page in a new tab instead.
 */
export function BookMeeting({
	className,
	variant = "default",
}: {
	className?: string;
	variant?: "default" | "outline";
}) {
	const { ui } = useContent();
	const { resolvedTheme } = useTheme();
	const embedReady = useRef(false);

	// Load the embed once, and keep the popup's theme in step with the site's.
	useEffect(() => {
		let cancelled = false;
		getCalApi({ namespace: booking.namespace })
			.then((cal) => {
				if (cancelled) return;
				embedReady.current = true;
				cal("ui", {
					theme: resolvedTheme === "light" ? "light" : "dark",
					hideEventTypeDetails: false,
					layout: "month_view",
					cssVarsPerTheme: {
						light: { "cal-brand": "#6e56cf" },
						dark: { "cal-brand": "#a48fff" },
					},
				});
			})
			.catch(() => {
				// The click falls back to the plain booking page.
			});
		return () => {
			cancelled = true;
		};
	}, [resolvedTheme]);

	return (
		// The embed listens for clicks on anything with data-cal-link; it opens the popup itself.
		<button
			type="button"
			data-cal-namespace={booking.namespace}
			data-cal-link={booking.calLink}
			data-cal-config='{"layout":"month_view"}'
			onClick={() => {
				if (!embedReady.current)
					window.open(booking.url, "_blank", "noopener,noreferrer");
			}}
			className={cn(buttonVariants({ variant }), className)}
		>
			{ui.bookMeeting}
		</button>
	);
}
