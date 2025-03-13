import Image from "next/image";
import Link from "next/link";

interface TestimonyCardProps {
	img: string;
	name: string;
	content: string;
}

const TestimonyCard = ({ name, content, img }: TestimonyCardProps) => {
	return (
		<div className="col aspect-square justify-between">
			<div>
				<Image
					alt={"Depoimento"}
					width={70}
					height={70}
					src={img}
					className="aspect-square rounded-full ring-muted-foreground ring-offset-2"
				/>
				<p className="text-center">{content}</p>
			</div>
			<div className="flex gap-4 divide-x">
				<h3>{name}</h3>
			</div>
		</div>
	);
};

export { TestimonyCard, type TestimonyCardProps };
