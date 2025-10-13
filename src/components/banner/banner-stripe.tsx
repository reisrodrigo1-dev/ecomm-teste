import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import Link from "next/link";

const BannerStripe = async () => {
	// const stripeBanner = await db.stripe.findFirst({
	// 	orderBy: { createdAt: "desc" },
	// });

	// if (!stripeBanner) return;

	const url =
		"https://conteudo.meucurso.com.br/oab2fase-44?_gl=1*h9m95k*_gcl_au*MTI3OTc0NjI1Ni4xNzU5NDkzNDMzLjE3MDI1OTMwNTUuMTc1OTk0NTUzNS4xNzU5OTQ1NTQ4*_ga*MTQ3NzcxODcyOC4xNzUxNjQyMDQ1*_ga_6ZHECSWT4R*czE3NjAzNzIyMDMkbzE1NCRnMSR0MTc2MDM3Mjc2OSRqNTUkbDAkaDA";

	return (
		<Link
			href={url}
			target="_blank"
			className="relative flex h-max w-full max-w-[450px] md:max-w-[1840px]"
		>
			<AspectRatio ratio={10}>
				<Image
					alt={
						"campanha"
						//	stripeBanner.campaingName
					}
					src={
						"/stripe/stripe-banner.png"
						//	stripeBanner.image
					}
					fill
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe };
