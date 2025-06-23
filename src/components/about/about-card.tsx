import Image from "next/image";

interface AboutCardProps {
	title: string;
	text: string;
	image: string;
}

const AboutCard = ({ text, title, image }: AboutCardProps) => {
	return (
		<div className="col items-center gap-5 text-center">
			<Image
				className="size-30"
				alt={title}
				src={image}
				width={120}
				height={120}
			/>
			<h3 className="font-semibold text-2xl text-accent-primary">{title}</h3>
			<p className="max-w-100">{text}</p>
		</div>
	);
};

export { AboutCard, type AboutCardProps };
