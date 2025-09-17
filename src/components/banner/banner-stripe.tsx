import { AspectRatio } from "@/components/ui/aspect-ratio";
import { db } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

const BannerStripe = async () => {
	const stripeBanner = await db.stripe.findFirst({
		orderBy: {
			createdAt: "desc",
		},
	});
	if (!stripeBanner) return;

	return (
		<Link
			href={stripeBanner.link}
			target="_blank"
			className="relative flex h-max w-full max-w-[450px] md:max-w-[1840px]"
		>
			<AspectRatio ratio={10}>
				<Image
					alt={stripeBanner.campaingName}
					src={stripeBanner.image}
					fill
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe };
