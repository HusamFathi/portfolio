import { Button } from "@portfolio/ui/components/button";
import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/components/theme-provider";
import { useContent } from "@/lib/content";

/**
 * One button that flips between light and dark. The theme starts as "system", so a first visit
 * follows the visitor's OS; pressing the button stores an explicit choice from then on. The icons
 * swap on the `dark` class alone, so they are right before React runs.
 */
export function ModeToggle() {
	const { resolvedTheme, setTheme } = useTheme();
	const { ui } = useContent();

	return (
		<Button
			variant="outline"
			size="icon-lg"
			className="relative"
			onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
		>
			<Sun className="h-[1.1rem] w-[1.1rem] scale-100 rotate-0 transition-transform motion-reduce:transition-none dark:scale-0 dark:-rotate-90" />
			<Moon className="absolute h-[1.1rem] w-[1.1rem] scale-0 rotate-90 transition-transform motion-reduce:transition-none dark:scale-100 dark:rotate-0" />
			<span className="sr-only">{ui.changeTheme}</span>
		</Button>
	);
}
