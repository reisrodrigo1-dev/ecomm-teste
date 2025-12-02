import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Calendar } from "@/components/calendar/calendar";
import { CourseCta } from "@/components/courses/course-cta";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { RecomendationCard } from "@/components/recomendation/recomendation-card";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import {
	calendarOab2,
	categoryEnumOAB2,
	recommendedCards,
} from "@/constants/oab2/oab2-data";
import { segundaFaseData } from "@/constants/pages";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
	title: "Curso 2ª Fase da OAB | Online e Presencial",
	description:
		"Prepare-se para a 2ª Fase da OAB com nosso curso. Escolha entre aulas online ou presenciais para o seu aprendizado. Inscreva-se no Meu Curso.",
};

export default function CourseOab2Page() {
	return (
		<div>
			<h1 className="sr-only">Curso 2ª Fase da OAB | Online e Presencial</h1>
			<BannerCarouselRender id={BannerId.OAB2} />
			<div className="col wrapper gap-20">
				<section>
					<CourseCta
						title={segundaFaseData.title}
						description={segundaFaseData.description}
						video={{
							title: "OAB 2 FASE",
							url: "https://www.youtube.com/embed/z8q_uF-VvSI?si=FesOQD1IgBJbvFEM",
						}}
					/>
				</section>
				<section className="col justify-center gap-10 md:flex-row">
					<Calendar
						title="Cronograma MeuCurso - 45º Exame de Ordem"
						calendar={calendarOab2}
					/>
				</section>
				<section>
					<CategoryTabs
						mapItems={categoryEnumOAB2}
						defaultValue={categoryEnumOAB2[0].id}
					>
						{({ id, urlkey }) => (
							<Suspense fallback={"Carregando..."}>
								<ProductCarouselRender
									itemsPerView={4}
									categoryUrlKey={urlkey}
									category={id}
								/>
							</Suspense>
						)}
					</CategoryTabs>
				</section>
				<section>
					<div className="col h-full justify-between gap-5 pb-10 sm:flex-row">
						{recommendedCards.map((item) => (
							<RecomendationCard
								key={item.id}
								{...item}
							/>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}
