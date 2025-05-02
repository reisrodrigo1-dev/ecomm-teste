import Image from "next/image";
import Link from "next/link";

interface ProfessorCardProps {
	img: string;
	name: string;
	link: string;
}

const ProfessorCard = ({ img, name, link }: ProfessorCardProps) => {
	return (
		<Link
			href={`/professor/${link}`}
			className="relative aspect-square size-72 overflow-hidden rounded-xl duration-300 ease-linear hover:scale-105"
		>
			<Image
				fill
				alt={name}
				src={img}
				className="object-contain"
			/>
		</Link>
	);
};

export { ProfessorCard, type ProfessorCardProps };
