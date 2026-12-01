import { Button } from "@portfolio/ui/components/button";
import { CopyIcon } from "lucide-react";
import { toast } from "sonner";

import { useContent } from "@/lib/content";

export function CopyEmail({ email }: { email: string }) {
	const { contact } = useContent().ui;
	async function copy() {
		try {
			await navigator.clipboard.writeText(email);
			toast.success(contact.copied, { description: email });
		} catch {
			// Clipboard blocked (permissions, insecure context): say what to do instead.
			toast.error(contact.copyFailed, {
				description: contact.copyFailedHint,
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
			{contact.copyEmail}
		</Button>
	);
}
