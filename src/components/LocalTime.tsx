"use client";

import { useEffect, useState } from "react";

/**
 * The current time in `timeZone`, followed by " in ". Renders nothing until JavaScript runs,
 * so the static HTML never shows a placeholder clock.
 */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  if (!time) return null;
  return (
    <>
      <span className="sr-only">Local time </span>
      <time dateTime={time} className="text-fg-2">
        {time}
      </time>{" "}
      in{" "}
    </>
  );
}
