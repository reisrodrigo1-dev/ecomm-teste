import { getCourseInfos } from "@/services/service-categories";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Button, buttonVariants } from "../ui/button";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "../ui/hover-card";

const SubNavMenuChildRender = async () => {
	const courses = await getCourseInfos();

	return (
		<div>
			{courses.map((item) => (
				<div
					className="flex w-full justify-between"
					key={item.id}
				>
					<HoverCard
						openDelay={1}
						closeDelay={0}
					>
						<HoverCardTrigger asChild>
							<Button
								asChild
								variant={"ghost"}
								className="flex w-full items-center justify-between"
							>
								<Link href={item.UrlKey}>
									<h4 className="text-start">{item.text}</h4>
									{item.ChildCategory.length > 0 && <CaretRight />}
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
									asChild
								>
									<Link href={product.UrlKey}>{product.text}</Link>
								</Button>
							))}
						</HoverCardContent>
					</HoverCard>
				</div>
			))}
		</div>
	);
};

export { SubNavMenuChildRender };
