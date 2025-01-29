import Image from "next/image";
import Link from "next/link";

interface BannerProps {
	src: string;
	link: string;
	name: string;
}

const Banner = ({ src, link, name }: BannerProps) => {
	return (
		<Link href={link}>
			<picture>
				<Image
					alt={name}
					height={800}
					width={2500}
					src={src}
					placeholder="blur"
					blurDataURL="/logos/meu_curso_logo.png"
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
				/>
			</picture>
		</Link>
	);
};

export { Banner, type BannerProps };
