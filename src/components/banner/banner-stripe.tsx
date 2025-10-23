import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import Link from "next/link";

const BannerStripe = async () => {
	const url = "https://conteudo.meucurso.com.br/oab2fase-44";

	return (
		<Link
			href={url}
			target="_blank"
			className="relative flex h-max w-full max-w-[450px] md:max-w-[1840px]"
		>
			<AspectRatio ratio={10}>
				<Image
					alt={"campanha"}
					src={"/tripa/tripa.png"}
					fill
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe };
