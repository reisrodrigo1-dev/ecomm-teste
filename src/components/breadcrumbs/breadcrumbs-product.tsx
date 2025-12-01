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
	cateogoryTitle: string;
	urlkey: string;
}

const BreadcrumbsProduct = ({
	productName,
	cateogoryTitle,
	urlkey,
}: BreadcrumbsProps) => {
	return (
		<Breadcrumb className="font-semibold">
			<BreadcrumbList className="">
				<BreadcrumbItem>
					<BreadcrumbLink href="/">Início</BreadcrumbLink>
				</BreadcrumbItem>
				<BreadcrumbSeparator />
				{cateogoryTitle && (
					<>
						<BreadcrumbItem>
							<BreadcrumbLink href={urlkey}>{cateogoryTitle}</BreadcrumbLink>
						</BreadcrumbItem>

						<BreadcrumbSeparator />
					</>
				)}
				<BreadcrumbItem>
					<BreadcrumbPage>{productName}</BreadcrumbPage>
				</BreadcrumbItem>
			</BreadcrumbList>
		</Breadcrumb>
	);
};

export { BreadcrumbsProduct, type BreadcrumbsProps };
