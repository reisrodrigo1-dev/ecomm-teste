import { BreadcrumbsProduct } from "@/components/breadcrumbs/breadcrumbs-product";
import { type CategoryNames, colorMap } from "@/constants/products-data";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { HTMLAttributes } from "react";

interface ProductHeaderProps extends HTMLAttributes<HTMLDivElement> {
	items: Pick<
		Product,
		| "ApiEcommerceFrontEndTypes"
		| "Name"
		| "CoordinatorName"
		| "CourseCoordinatorUrl"
		| "ProductImageDetailsUrl"
	>;
	borderColor?: string;
	categoryTitle: CategoryNames;
}

const ProductHeader = ({
	items,
	borderColor,
	categoryTitle,
	className,
	...props
}: ProductHeaderProps) => {
	const headerColor = colorMap[items.ApiEcommerceFrontEndTypes] || null;

	return (
		<section
			className={cn(
				"wrapper w-full max-w-full items-center gap-10 border-b pb-7 text-white shadow-lg",
				headerColor,
				className,
			)}
			{...props}
		>
			<div className="contain col">
				<BreadcrumbsProduct
					productName={items?.Name}
					cateogoryTitle={categoryTitle}
				/>

				<h1 className={cn("max-w-4xl font-bold text-6xl leading-18")}>
					{items?.Name}
				</h1>
			</div>
		</section>
	);
};

export { ProductHeader, type ProductHeaderProps };
