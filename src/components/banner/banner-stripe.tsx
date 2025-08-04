import { AspectRatio } from "@/components/ui/aspect-ratio";
import { meuCursoLinks } from "@/constants/links";
import Image from "next/image";
import Link from "next/link";

interface BannerStripeProps {
	imageURL: string;
	redirectTo: string;
	name: string;
}

const BannerStripe = ({ name, imageURL, redirectTo }: BannerStripeProps) => {
	const href = redirectTo.startsWith("https://")
		? redirectTo
		: `${meuCursoLinks.content}${redirectTo[0] === "/" ? redirectTo : `/${redirectTo}`}`;

	return (
		<Link
			href={href}
			target="_blank"
			className="relative flex h-max w-full max-w-[450px] md:max-w-[1840px]"
		>
			<AspectRatio ratio={10}>
				<Image
					alt={name}
					src={imageURL}
					fill
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe, type BannerStripeProps };
