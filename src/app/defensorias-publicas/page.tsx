import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Blog } from "@/components/blog/blog";
import { ProductCarousel } from "@/components/product/carousel/product-carousel";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import { CategoryIds } from "@/constants/categories-data";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

const BUTTON_URL = "https://conteudo.meucurso.com.br/concursos-meucurso";

export const metadata: Metadata = {
	title: "Defensorias Públicas",
};

export default async function DPEPage() {
	return (
		<div className="bg-purple-950">
			<BannerCarouselRender id={BannerId.DEFENSORIA} />
			<div className="col wrapper items-center justify-center gap-20 pb-20">
				<section className="flex w-full items-start justify-center gap-30">
					<div className="col max-w-125 gap-5 text-justify text-lg">
						<p>
							<strong>
								Prepare-se de forma estratégica para o Concurso de Analista de
								Defensoria Pública de SP!{" "}
							</strong>
							Quer dar o próximo passo rumo à sua aprovação no{" "}
							<strong>
								{" "}
								Concurso de Analista de Defensoria Pública de SP?{" "}
							</strong>{" "}
							Este é o momento decisivo para assumir o cargo dos sonhos!
						</p>
						<p>
							Nosso curso é{" "}
							<strong>100% focado no Termo de Referência da DPE-SP</strong> e no
							contrato com a banca <strong>FCC</strong>, por isso você terá todo
							o conteúdo alinhado com as exigências do concurso. Além disso,
							desenvolvemos o material a partir do edital para garantir uma
							preparação completa e estratégica.
						</p>
					</div>
					<div className="col h-full w-full max-w-150 flex-1 gap-5">
						<iframe
							style={{ aspectRatio: "16/9" }}
							width="100%"
							height="auto"
							src="https://www.youtube.com/embed/xBhxqvqsX6U?si=UWCLMHWPbET-CNyr"
							title="YouTube video player"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							className="rounded-md outline-0"
						/>
						<Link
							className="w-full rounded-md bg-green-700 py-2 text-center font-bold"
							href={BUTTON_URL}
						>
							BAIXE O CRONOGRAMA
						</Link>
					</div>
				</section>
				<section>
					<Suspense fallback={"Carregando..."}>
						<ProductCarouselRender
							categoryUrlKey={"Concursos-Publicos-Defensoria-Publica"}
							category={CategoryIds.DEFENSORIA}
						/>
					</Suspense>
				</section>
				<Blog />
			</div>
		</div>
	);
}
