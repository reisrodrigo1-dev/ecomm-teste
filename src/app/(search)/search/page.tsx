import { ProductCard } from "@/components/product/card/product-card";
import { getSearchProductList } from "@/services/service-products";
import { Suspense } from "react";

interface PageProps {
	searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
	const query = (await searchParams).q;

	if (!query) return;

	const data = await getSearchProductList({ name: query });

	return (
		<div className="col contain gap-10">
			<div className="card w-full border shadow-none">
				<h1 className="font-semibold">{query}</h1>
				<h2 className="opacity-50">{data.length} produtos encontrados</h2>
			</div>
			<div className="flex flex-wrap justify-between gap-5">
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
	);
}

export { SearchPage, type PageProps };
