import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const BannerStripe = async () => {
	const url = "https://lp.meucurso.com.br/oab/jornada45/";
	const image = "/tripa/TRIPA.png";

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
