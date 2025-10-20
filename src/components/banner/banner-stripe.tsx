import { AspectRatio } from "@/components/ui/aspect-ratio";
import db from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

const BannerStripe = async () => {
	const stripeBanner = await db.stripe.findFirst({
		orderBy: { createdAt: "desc" },
	});

	if (!stripeBanner) return;

	const { campaingName, link } = stripeBanner;

	return (
		<Link
			href={link}
			target="_blank"
			className="relative flex h-max w-full max-w-[450px] md:max-w-[1840px]"
		>
			<AspectRatio ratio={10}>
				<Image
					alt={campaingName}
					src={"https://campanhas.meucurso.com.br/TRIPA/TRIPA.png"}
					fill
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe };
