import Image from "next/image";
import Link from "next/link";

interface BannerProps {
	src: string;
	link: string;
	name: string;
	isMobile?: boolean;
}

const Banner = ({ src, link, name, isMobile }: BannerProps) => {
	return (
		<Link href={link}>
			<picture>
				<Image
					priority
					alt={name}
					height={isMobile ? 370 : 800}
					width={isMobile ? 370 : 2500}
					src={src}
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
				/>
			</picture>
		</Link>
	);
};

export { Banner, type BannerProps };
