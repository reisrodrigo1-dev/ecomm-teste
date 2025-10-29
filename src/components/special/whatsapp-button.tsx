import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const WhatsappButton = () => {
	return (
		<Button
			asChild
			type="button"
			className="fixed right-5 bottom-20 z-10 mb-2 size-10 self-end rounded-full bg-background p-2 transition-all sm:sticky sm:right-10 sm:bottom-15"
		>
			<Link
				target="_blank"
				href={"https://api.whatsapp.com/send?phone=5511991884370"}
			>
				<Image
					width={30}
					height={30}
					alt="WhatsApp"
					src={"/icons/whatsapp.svg"}
				/>
			</Link>
		</Button>
	);
};

export { WhatsappButton };
