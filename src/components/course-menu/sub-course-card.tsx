import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

interface SubCourseCardProps {
	item: Course;
	index: number;
}

const SubCourseCard = ({ item, index }: SubCourseCardProps) => {
	const qtyCoursesLinks = 5;

	const href =
		index < qtyCoursesLinks ? `${item.URL}` : `/categorias/${item.UrlKey}`;

	return (
		<HoverCard
			openDelay={1}
			closeDelay={0}
		>
			<HoverCardTrigger asChild>
				<Button
					asChild
					variant={"ghost"}
					className="flex w-full items-center justify-between transition-all duration-200"
				>
					<Link href={href}>
						<h4 className="text-start">{item.text}</h4>
						{item.ChildCategory.length > 0 && <CaretRightIcon />}
					</Link>
				</Button>
			</HoverCardTrigger>
			<HoverCardContent
				side="right"
				sideOffset={18}
				align="start"
				className="flex w-max flex-col justify-center p-0"
			>
				{item.ChildCategory.map((product) => (
					<Button
						variant={"ghost"}
						key={product.id}
						className="rounded-none transition-all duration-200"
						asChild
					>
						<Link href={`/categorias/${product.UrlKey}`}>{product.text}</Link>
					</Button>
				))}
			</HoverCardContent>
		</HoverCard>
	);
};

export { SubCourseCard, type SubCourseCardProps };
