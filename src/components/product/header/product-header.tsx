import { BreadcrumbsProduct } from "@/components/breadcrumbs/breadcrumbs-product";
import { categoryCourseUrl, categoryTitle } from "@/constants/categories-data";
import { colorMap } from "@/constants/products-data";
import { cn } from "@/lib/utils";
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
}

const ProductHeader = ({
	items,
	borderColor,
	className,
	...props
}: ProductHeaderProps) => {
	const headerColor =
		colorMap[items.ApiEcommerceFrontEndTypes]?.gradient || null;

	const typeofProduct = items.Name.split(" ")[0];

	const category =
		categoryTitle[items.ApiEcommerceFrontEndTypes] || typeofProduct === "Detona"
			? "Detona"
			: "Maratona";
	const categoryUrlkey =
		categoryCourseUrl[items.ApiEcommerceFrontEndTypes] || "/";

	return (
		<section
			className={cn(
				"flex w-full justify-center text-white shadow-lg",
				headerColor,
				className,
			)}
			{...props}
		>
			<div className="contain col wrapper gap-10 pb-7 md:px-20">
				<BreadcrumbsProduct
					urlkey={categoryUrlkey}
					productName={items?.Name}
					cateogoryTitle={category}
				/>

				<h1
					className={cn(
						"max-w-4xl font-bold text-3xl md:text-6xl md:leading-18",
					)}
				>
					{items?.Name}
				</h1>
			</div>
		</section>
	);
};

export { ProductHeader, type ProductHeaderProps };
