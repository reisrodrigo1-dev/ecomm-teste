import Image from "next/image";
import Link from "next/link";

interface BannerProps {
	src: string;
	link: string;
	name: string;
}

const Banner = ({ src, link, name }: BannerProps) => {
	return (
		<Link
			href={link}
			className="flex w-full"
		>
			<picture className="">
				<Image
					width={1323}
					height={400}
					alt={name}
					src={src}
				/>
			</picture>
		</Link>
	);
};

export { Banner, type BannerProps };
