import { BreadcrumbsProduct } from "@/components/breadcrumbs/breadcrumbs-product";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { CategoryNames, FrontendId } from "@/data/course-data";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { HTMLAttributes } from "react";

interface ProductHeaderProps extends HTMLAttributes<HTMLDivElement> {
	productName: string;
	categoryTitle: CategoryNames;
	coordinatorImage: string;
	frontType: FrontendId;
}

const ProductHeader = ({
	coordinatorImage,
	categoryTitle,
	productName,
	className,
	frontType,
	...props
}: ProductHeaderProps) => {
	return (
		<div
			className={cn(
				"flex items-baseline justify-center gap-10 p-10 pb-0 text-white",
				className,
			)}
			{...props}
		>
			<div className="contain max-h-[400px] justify-between p-0 2xl:justify-around">
				<div className="col items-start gap-10">
					<BreadcrumbsProduct
						productName={productName}
						cateogoryTitle={categoryTitle}
					/>
					<h1 className="font w-full max-w-[500px] border-amber-400 border-b-8 font-bold text-6xl">
						{productName}
					</h1>
				</div>
				<Image
					width={600}
					height={400}
					alt="Coordinator image"
					src={coordinatorImage}
					className="object-cover"
				/>
			</div>
		</div>
	);
};

export { ProductHeader, type ProductHeaderProps };
