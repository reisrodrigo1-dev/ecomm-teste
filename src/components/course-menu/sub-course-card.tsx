import { Button } from "@/components/ui/button";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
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

	const childItems = item.ChildCategory;

	// const handleSendEvent = (data: Course["ChildCategory"]) => {
	// 	return sendGTMEvent({
	// 		event: "categoryView",
	// 		ecommerce: {
	// 			level: "micro",
	// 			item_list_id: item.id,
	// 			item_list_name: item.text,
	// 			items: data.map((item) => ({
	// 				item_id: item.id,
	// 				item_name: item.text,
	// 				item_category: item.CategoryProducts,
	// 			})),
	// 		},
	// 	});
	// };

	return (
		<HoverCard
			openDelay={1}
			closeDelay={0}
		>
			<HoverCardTrigger
				asChild
				// onPointerEnter={() => handleSendEvent(childItems)}
			>
				<Button
					asChild
					variant={"ghost"}
					className="flex w-full items-center justify-between transition-all duration-200"
				>
					<Link href={href}>
						<h4 className="text-start">{item.text}</h4>
						{childItems.length > 0 && <CaretRightIcon />}
					</Link>
				</Button>
			</HoverCardTrigger>
			<HoverCardContent
				side="right"
				sideOffset={18}
				align="start"
				className="flex w-max flex-col justify-center p-0"
			>
				{childItems.map((product) => (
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
