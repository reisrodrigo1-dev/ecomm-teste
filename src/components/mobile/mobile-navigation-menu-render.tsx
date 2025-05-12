"use client";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getCourseInfos } from "@/services/service-categories";
import { CaretRight, SpinnerGap } from "@phosphor-icons/react/dist/ssr";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

interface MobileNavigationMenuRenderProps {}

const MobileNavigationMenuRender = (props: MobileNavigationMenuRenderProps) => {
	const {
		data: courses,
		isLoading,
		isError,
		error,
	} = useQuery({
		queryKey: ["course-info"],
		queryFn: async () => await getCourseInfos(),
	});
	return (
		<div className="max-h-175 min-h-50 overflow-y-scroll">
			{isError && error.message}
			{isLoading && (
				<SpinnerGap
					className="animate-spin"
					size={20}
				/>
			)}
			<Accordion
				type="single"
				collapsible
			>
				{courses?.map((item, i) => (
					<AccordionItem
						value={item.id.toString()}
						className="w-full justify-between"
						key={item.id}
					>
						<AccordionTrigger
							className="p-4"
							classNameHeader="w-full"
							hiddenChevron={item.ChildCategory.length <= 0}
						>
							<h4 className="text-start font-semibold">{item.text}</h4>
						</AccordionTrigger>
						<AccordionContent className="col w-full items-start divide-y-2 ">
							{item.ChildCategory.map((product) => (
								<Link
									key={product.id}
									href={`/categorias/${product.UrlKey}`}
									className="w-full"
								>
									<h5 className="p-2 px-4 ">{product.text}</h5>
								</Link>
							))}
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		</div>
	);
};

export { MobileNavigationMenuRender, type MobileNavigationMenuRenderProps };
