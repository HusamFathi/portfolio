/** Zero-padded two-digit index: 1 → "01". */
export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Props for a link that opens in a new tab. */
export const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;
