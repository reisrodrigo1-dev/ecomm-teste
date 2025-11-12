import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import Link from "next/link";

const BannerStripe = async () => {
	const url = "https://www.meucurso.com.br/mentoria-de-recursos";
	const image = "https://campanhas.meucurso.com.br/tripa/TRIPA.png";
	return (
		<Link
			href={url}
			target="_blank"
			className="relative flex h-max w-full max-w-[450px] md:max-w-[1840px]"
		>
			<AspectRatio ratio={10}>
				<Image
					alt={"campanha"}
					src={image}
					fill
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe };
