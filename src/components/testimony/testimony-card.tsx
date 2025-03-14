import Image from "next/image";

interface TestimonyCardProps {
	img: string;
	name: string;
	content: string;
}

const TestimonyCard = ({ name, content, img }: TestimonyCardProps) => {
	return (
		<div className="col aspect-square w-90 items-center justify-between rounded-xl border p-5">
			<div className="col items-center justify-center">
				<Image
					alt={"Depoimento"}
					width={100}
					height={100}
					src={img}
					className="aspect-square rounded-full ring-muted-foreground ring-offset-2"
				/>
				<p className="text-center">{content}</p>
			</div>
			<div className="font-semibold">
				<h3>{name}</h3>
			</div>
		</div>
	);
};

export { TestimonyCard, type TestimonyCardProps };
