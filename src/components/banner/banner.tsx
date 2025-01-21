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
			className="flex"
		>
			<picture>
				<Image
					priority
					alt={name}
					width={1273}
					height={400}
					src={src}
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
				/>
			</picture>
		</Link>
	);
};

export { Banner, type BannerProps };
