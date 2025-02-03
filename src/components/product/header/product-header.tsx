import { BreadcrumbsProduct } from "@/components/breadcrumbs/breadcrumbs-product";
import type { CategoryNames, FrontendType } from "@/constants/products-data";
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
				"flex w-full items-baseline justify-center gap-10 py-3 text-white sm:p-10 sm:pb-0",
				className,
			)}
			{...props}
		>
			<div
				className={cn("contain h-max flex-col justify-between 2xl:justify-around")}
			>
				<BreadcrumbsProduct
					productName={items?.Name}
					cateogoryTitle={categoryTitle}
				/>
				<div className="flex w-full items-center justify-between">
					<div className="w-full">
						<h1
							className={cn(
								"w-full max-w-[950px] border-amber-400 border-b-8 pb-4 font-bold text-6xl",
								!imageToBeDisplayed && "max-w-none pb-5 text-center",
								borderColor,
							)}
						>
							{items?.Name}
						</h1>
						<h2 className="font-semibold text-2xl">{items?.CoordinatorName}</h2>
					</div>

					{imageToBeDisplayed && (
						<Image
							width={size.width}
							height={size.height}
							alt="Coordinator image"
							src={imageToBeDisplayed}
							className="hidden object-cover sm:block"
						/>
					)}
				</div>
			</div>
		</div>
	);
};

export { ProductHeader, type ProductHeaderProps };
