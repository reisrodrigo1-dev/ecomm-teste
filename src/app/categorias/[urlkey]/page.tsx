import { ProductCard } from "@/components/product/card/product-card"
import { getProductsCategoriesByUrlKey } from "@/services/service-categories"
import { getProducts } from "@/services/service-products"

interface CategoryPageProps {
    params: Promise<{ urlkey: string }>
}
export default async function CategoryPage({ params }: CategoryPageProps) {
    const { urlkey } = await params
    const category = await getProductsCategoriesByUrlKey(urlkey)
    const data = await getProducts(category[0].id)

    return (
        <div className="flex justify-center">
            <div className="col contain gap-10 py-10">
                <div className="card w-full border shadow-none">
                    <h1 className="font-semibold">
                        {category[0].text}
                    </h1>
                    <h2 className="opacity-50">
                        {data.length} produtos encontrados
                    </h2>
                </div>
                <div className="flex flex-wrap justify-center gap-5 gap-y-10 md:justify-start">

                    {data.map(item => (
                        <div className="max-h-[380px]" key={item.ProductId} >
                            <ProductCard product={item} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}