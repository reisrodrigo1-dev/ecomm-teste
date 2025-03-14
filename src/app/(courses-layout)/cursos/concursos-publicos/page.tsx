import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { CourseCarouselVideo } from "@/components/courses/course-carousel-video";
import { CourseNav } from "@/components/courses/course-nav";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import {
	categoryEnumCONT,
	contestCards,
	contestVideos,
} from "@/constants/contest/contest-data";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
	title: "Curso Preparatório para Concursos Jurídicos",
	description:
		"Prepare-se para a 2ª Fase da OAB com nosso curso. Escolha entre aulas online ou presenciais para o seu aprendizado. Inscreva-se no Meu Curso.",
};

export default function ContestCoursePage() {
	return (
		<div>
			<BannerCarouselRender id={BannerId.CONT} />
			<div className="col wrapper gap-20">
				<section>
					<CourseNav cards={contestCards} />
				</section>
				<section>
					<CategoryTabs
						mapItems={categoryEnumCONT}
						defaultValue={categoryEnumCONT[0].id}
					>
						{({ id, urlkey }) => (
							<Suspense fallback={"Carregando..."}>
								<ProductCarouselRender
									categoryUrlKey={urlkey}
									category={id}
								/>
							</Suspense>
						)}
					</CategoryTabs>
				</section>
				<section>
					<CourseCarouselVideo videos={contestVideos} />
				</section>
			</div>
		</div>
	);
}
