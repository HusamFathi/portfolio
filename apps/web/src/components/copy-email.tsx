import { Button } from "@portfolio/ui/components/button";
import { CopyIcon } from "lucide-react";
import { toast } from "sonner";

export function CopyEmail({ email }: { email: string }) {
	async function copy() {
		try {
			await navigator.clipboard.writeText(email);
			toast.success("Email copied", { description: email });
		} catch {
			// Clipboard blocked (permissions, insecure context): say what to do instead.
			toast.error("Couldn’t copy the email", {
				description: "Select the address and copy it yourself.",
			});
		}
	}

	return (
		<Button
			variant="outline"
			onClick={copy}
			className="h-10 gap-2 px-3.5 text-sm"
		>
			<CopyIcon aria-hidden />
			Copy email
		</Button>
	);
}
