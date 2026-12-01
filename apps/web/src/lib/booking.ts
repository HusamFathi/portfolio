/**
 * Cal.com booking. Change the link here and every "Book a meeting" button follows.
 * Both values are public: the embed needs no API key, and none belongs in this repo.
 */
export const booking = {
	/** The event the popup opens: "<username>/<event slug>". */
	calLink: "husamfathi/30min",
	/** The same event as a plain page, used if the embed can't load. */
	url: "https://cal.com/husamfathi/30min",
	/** Isolates this site's embed from any other on the page. */
	namespace: "book-meeting",
} as const;
