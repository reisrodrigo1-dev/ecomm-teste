import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const Whatsapp = () => {
	return (
		<Link
			href={"https://chat.whatsapp.com/HpsfEVswINFDEH84Qecvgf"}
			target="_blank"
			className="flex w-full items-center justify-center"
		>
			<WhatsappLogo
				size={48}
				className="text-green-500"
			/>
			<h3 className="font-semibold font-sora text-xl">
				Clique e participe da
				<br />
				<span>COMUNIDADE EXCLUSIVA WHATSAPP</span>
			</h3>
		</Link>
	);
};

export { Whatsapp };
