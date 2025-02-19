import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import Link from "next/link";

interface BannerStripeProps {
	url: string;
	name: string;
}

const BannerStripe = ({ name, url }: BannerStripeProps) => {
	return (
		<Link
			href={"https://conteudo.meucurso.com.br/oab-2-fase-meucurso"}
			target="_blank"
			className="relative flex h-max w-full max-w-[450px] md:max-w-[1820px] "
		>
			{/* to be defined */}
			<AspectRatio ratio={10}>
				<Image
					alt={name}
					src={url}
					fill
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe, type BannerStripeProps };
