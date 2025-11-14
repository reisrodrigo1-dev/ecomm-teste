import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import Link from "next/link";

const BannerStripe = async () => {
	const date = new Date();

	const url =
		date.getDate() <= 14
			? "https://www.meucurso.com.br/mentoria-de-recursos"
			: "https://lp.meucurso.com.br/oab/jornada45/";

	const image =
		date.getDate() <= 14
			? "https://campanhas.meucurso.com.br/tripa/TRIPA.png"
			: "/tripa/tripa.png";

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
