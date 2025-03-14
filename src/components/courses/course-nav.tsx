import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import Link from "next/link";

interface CourseNavProps {
	cards: CourseCards[];
}

const CourseNav = ({ cards }: CourseNavProps) => {
	return (
		<div className="col items-center gap-5 py-10">
			<h3 className="font-semibold text-3xl text-muted-foreground">
				Navegue pela categoria que você procura
			</h3>
			<div className="flex w-full justify-evenly">
				{cards.map((item) => (
					<Link
						href={item.url}
						key={item.id}
						className="w-full max-w-[280px] transition-all duration-200 hover:scale-102"
					>
						<AspectRatio ratio={21 / 10}>
							<Image
								className="rounded-2xl"
								src={item.image}
								alt={item.name}
								fill
							/>
						</AspectRatio>
					</Link>
				))}
			</div>
		</div>
	);
};

export { CourseNav, type CourseNavProps };
