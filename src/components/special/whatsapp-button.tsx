import { Button } from "@/components/ui/button";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const WhatsappButton = () => {
	return (
		<Button
			asChild
			type="button"
			variant={"outline"}
			className="fixed right-5 bottom-20 z-10 mb-2 size-10 self-end rounded-full p-2 transition-all sm:sticky sm:right-10 sm:bottom-15"
		>
			<Link
				target="_blank"
				href={"https://api.whatsapp.com/send?phone=5511991884370"}
			>
				<WhatsappLogoIcon
					className="size-7"
					weight="fill"
					color="green"
					size={32}
				/>
			</Link>
		</Button>
	);
};

export { WhatsappButton };
