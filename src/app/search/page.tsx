import { ProductCard } from "@/components/product/card/product-card";
import { cn } from "@/lib/utils";
import { getSearchProductList } from "@/services/service-products";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface PageProps {
	searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
	const query = (await searchParams).q;

	if (!query) return notFound();

	const data = await getSearchProductList({ name: query });

	return (
		<div className="wrapper my-10 flex justify-center">
			<div className="col contain gap-10">
				<div className="card w-full border shadow-none">
					<h1 className="font-semibold">{query}</h1>
					<h2 className="opacity-50">{data.length} produtos encontrados</h2>
				</div>
				<div
					className={cn(
						"flex flex-wrap justify-center gap-5 md:justify-between",
						data.length < 4 && "justify-start",
					)}
				>
					<Suspense fallback="carregando...">
						{data.map((item) => (
							<ProductCard
								product={item}
								key={item.ProductId}
							/>
						))}
					</Suspense>
				</div>
			</div>
		</div>
	);
}

export { SearchPage, type PageProps };
