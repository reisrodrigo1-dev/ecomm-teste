import { BreadcrumbsProduct } from "@/components/breadcrumbs/breadcrumbs-product";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { CategoryNames, FrontendType } from "@/data/products-data";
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
	size: {
		height: number;
		width: number;
	};
}

const ProductHeader = ({
	items,
	borderColor,
	size,
	categoryTitle,
	className,
	...props
}: ProductHeaderProps) => {
	const imageToBeDisplayed =
		items?.ProductImageDetailsUrl || items?.CourseCoordinatorUrl;

	return (
		<div
			className={cn(
				"flex w-full items-baseline justify-center gap-10 p-10 pb-0 text-white",
				className,
				!imageToBeDisplayed && "pb-10",
			)}
			{...props}
		>
			<div
				className={cn(
					"contain max-h-[450px] justify-between 2xl:justify-around",
				)}
			>
				<div className="col w-full items-start gap-10">
					<BreadcrumbsProduct
						productName={items?.Name}
						cateogoryTitle={categoryTitle}
					/>
					<h1
						className={cn(
							"w-full max-w-[950px] border-amber-400 border-b-8 pb-4 font-bold text-6xl",
							!imageToBeDisplayed && "max-w-none pb-5 text-center",
							borderColor,
						)}
					>
						{items?.Name}
					</h1>
					<h2>{items?.CoordinatorName}</h2>
				</div>
				{imageToBeDisplayed && (
					<Image
						width={size.width}
						height={size.height}
						alt="Coordinator image"
						src={imageToBeDisplayed}
						className="object-cover"
					/>
				)}
			</div>
		</div>
	);
};

export { ProductHeader, type ProductHeaderProps };
