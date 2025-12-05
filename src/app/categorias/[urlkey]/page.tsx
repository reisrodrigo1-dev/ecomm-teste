import { Banner } from "@/components/banner/banner";
import { ProductCard } from "@/components/product/card/product-card";
import { getProductsCategoriesByUrlKey } from "@/services/service-categories";
import { getProducts } from "@/services/service-products";
import type { Metadata } from "next";

interface CategoryPageProps {
	params: Promise<{ urlkey: string }>;
}

export async function generateMetadata({
	params,
}: CategoryPageProps): Promise<Metadata> {
	const { urlkey } = await params;

	const category = await getProductsCategoriesByUrlKey(urlkey);

	const text =
		category.length <= 0 ? "Produto não encontrado" : category[0].text;

	return {
		title: text,
		description: text,
	};
}

export default async function CategoryPage({ params }: CategoryPageProps) {
	const { urlkey } = await params;
	const category = await getProductsCategoriesByUrlKey(urlkey);

	console.log(category);

	if (category.length <= 0) {
		return (
			<div className="wrapper my-10 flex justify-center">
				<div className="col contain gap-10">
					<div className="card w-full border shadow-none">
						<h1 className="font-semibold">Produtos não encontrados</h1>
					</div>
				</div>
			</div>
		);
	}

	try {
		const categorySelected = category[0];
		const data = await getProducts(categorySelected.id);

		return (
			<div className="">
				{categorySelected.BannerFileUrl && (
					<Banner
						src={categorySelected.BannerFileUrl ?? ""}
						name={categorySelected.text}
						link={`/categorias/${categorySelected.UrlKey}`}
					/>
				)}
				<div className="wrapper my-10 flex justify-center">
					<div className="col contain gap-10">
						<div className="card w-full border shadow-none">
							<h1 className="font-semibold">{category[0].text}</h1>
							<h2 className="opacity-50">{data.length} produtos encontrados</h2>
						</div>
						<div className="flex flex-wrap justify-center gap-5 gap-y-10 md:justify-start">
							{data.map((item) => (
								<div
									className="max-h-[380px]"
									key={item.ProductId}
								>
									<ProductCard product={item} />
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		);
	} catch {
		return (
			<div className="wrapper my-10 flex justify-center">
				<div className="col contain gap-10">
					<div className="card w-full border shadow-none">
						<h1 className="font-semibold">{category[0].text}</h1>
						<h2 className="opacity-50">0 produtos encontrados</h2>
					</div>
					<div className="flex flex-wrap justify-center gap-5 gap-y-10 md:justify-start">
						Produtos não encontrados
					</div>
				</div>
			</div>
		);
	}
}
