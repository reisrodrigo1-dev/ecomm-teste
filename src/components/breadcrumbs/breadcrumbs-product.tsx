import type { CategoryNames } from "@/constants/products-data";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "../ui/breadcrumb";

interface BreadcrumbsProps {
	productName: string;
	cateogoryTitle: CategoryNames;
}

const BreadcrumbsProduct = ({
	productName,
	cateogoryTitle,
}: BreadcrumbsProps) => {
	return (
		<Breadcrumb className="font-semibold">
			<BreadcrumbList className="">
				<BreadcrumbItem>
					<BreadcrumbLink href="/">Ínicio</BreadcrumbLink>
				</BreadcrumbItem>
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					<BreadcrumbLink href="/oab">{cateogoryTitle}</BreadcrumbLink>
				</BreadcrumbItem>
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					<BreadcrumbPage>{productName}</BreadcrumbPage>
				</BreadcrumbItem>
			</BreadcrumbList>
		</Breadcrumb>
	);
};

export { BreadcrumbsProduct, type BreadcrumbsProps };
