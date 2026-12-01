import { type Content, en } from "@portfolio/content";
import { DirectionProvider } from "@portfolio/ui/components/direction";
import {
	createContext,
	type ReactNode,
	useContext,
	useLayoutEffect,
} from "react";

const ContentContext = createContext<Content>(en);

/** The content of the page being shown, in its language. */
export const useContent = () => useContext(ContentContext);

/**
 * Gives the page its language: components read their text from `useContent`, Base UI lays
 * out in the language's direction, and <html> carries its `lang` and `dir`.
 */
export function ContentProvider({
	content,
	children,
}: {
	content: Content;
	children: ReactNode;
}) {
	useDocumentLanguage(content);
	return (
		<ContentContext.Provider value={content}>
			<DirectionProvider direction={content.dir}>{children}</DirectionProvider>
		</ContentContext.Provider>
	);
}

/**
 * Sets <html lang dir> for the language. index.html already sets them before first paint;
 * this keeps them right when the language switch changes pages without a reload.
 */
function useDocumentLanguage({ locale, dir }: Content) {
	useLayoutEffect(() => {
		document.documentElement.lang = locale;
		document.documentElement.dir = dir;
	}, [locale, dir]);
}
