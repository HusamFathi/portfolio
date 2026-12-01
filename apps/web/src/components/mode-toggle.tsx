import { Button } from "@portfolio/ui/components/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@portfolio/ui/components/dropdown-menu";
import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/components/theme-provider";
import { useContent } from "@/lib/content";

export function ModeToggle() {
	const { setTheme } = useTheme();
	const { ui } = useContent();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button variant="outline" size="icon-lg" className="relative" />
				}
			>
				<Sun className="h-[1.1rem] w-[1.1rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
				<Moon className="absolute h-[1.1rem] w-[1.1rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
				<span className="sr-only">{ui.changeTheme}</span>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="min-w-36">
				<DropdownMenuItem className="text-sm" onClick={() => setTheme("light")}>
					{ui.themes.light}
				</DropdownMenuItem>
				<DropdownMenuItem className="text-sm" onClick={() => setTheme("dark")}>
					{ui.themes.dark}
				</DropdownMenuItem>
				<DropdownMenuItem
					className="text-sm"
					onClick={() => setTheme("system")}
				>
					{ui.themes.system}
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
