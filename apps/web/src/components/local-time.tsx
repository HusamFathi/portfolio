import { useEffect, useState } from "react";

import { useContent } from "@/lib/content";

/** The current time in `timeZone`, followed by " in " in the page's language. Renders nothing until the first tick. */
export function LocalTime({ timeZone }: { timeZone: string }) {
	const { ui } = useContent();
	const [time, setTime] = useState<string | null>(null);

	useEffect(() => {
		const fmt = new Intl.DateTimeFormat("en-GB", {
			hour: "2-digit",
			minute: "2-digit",
			hourCycle: "h23",
			timeZone,
		});
		const tick = () => setTime(fmt.format(new Date()));
		tick();
		const id = setInterval(tick, 30_000);
		return () => clearInterval(id);
	}, [timeZone]);

	if (!time) return null;
	return (
		<>
			<span className="sr-only">{ui.hero.localTime} </span>
			<time dateTime={time} className="text-foreground tabular-nums">
				{time}
			</time>{" "}
			{ui.hero.timeIn}{" "}
		</>
	);
}
