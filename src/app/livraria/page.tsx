import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { ProductCarousel } from "@/components/product/carousel/product-carousel";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { BannerId } from "@/constants/banners-data";
import { address } from "@/constants/help-data";
import { CategoryIds, categories } from "@/constants/products-data";
import Link from "next/link";

export default function LivrariaPage() {
    return (
        <div className="">
            <BannerCarouselRender id={BannerId.LIBRARY} />
            <div className="col w-full items-center justify-center pb-20">

                <h1 className="col py-20 text-center text-2xl">
                    <span className="font-bold text-4xl text-accent-primary">
                        AVISO!
                    </span>
                    <span>
                        Livros somente para retirada em nossa loja.
                    </span>
                    <Link href={address.mapLink} className="font-bold text-accent-primary text-xl">
                        R. Luis Coelho, 340 - Consolação, São Paulo
                    </Link>
                </h1>
                <ProductCarouselRender categoryName="E-Books" category={categories.EBOOK.id} categoryUrlKey={categories.EBOOK.categoryUrlKey} />
            </div>
        </div>
    )
}