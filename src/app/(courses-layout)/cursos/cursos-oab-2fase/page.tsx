import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { BannerStripe } from "@/components/banner/banner-stripe";
import { Calendar } from "@/components/calendar/calendar";
import { CourseCta } from "@/components/courses/course-cta";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import { calendarOab2, categoryEnumOAB2 } from "@/constants/oab2/oab2-data";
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
			<h1>Curso 2ª Fase da OAB | Online e Presencial</h1>
			<BannerCarouselRender id={BannerId.OAB2} />
			<BannerStripe
				url="/banners/stripe.webp"
				name="banner-stripe"
			/>
			<div className="col wrapper gap-20">
				<section className="px-40">
					<CourseCta
						title="A metodologia que vai te levar à aprovação na 2ª fase OAB"
						description={
							"No MeuCurso, acreditamos que a educação de qualidade é a chave para o sucesso em concursos públicos. Nosso compromisso é oferecer uma preparação completa e eficaz, com foco em disciplinas essenciais como a meteorologia. \n Proporcionamos um ambiente de aprendizado interativo e dinâmico, onde os estudantes podem acompanhar seu progresso e revisar conteúdos conforme necessário. Nossa plataforma é projetada para manter os alunos engajados e motivados, oferecendo uma experiência de estudo personalizada e eficiente."
						}
						video={{
							title: "OAB 2 FASE",
							url: "https://www.youtube.com/embed/z8q_uF-VvSI?si=FesOQD1IgBJbvFEM",
						}}
					/>
				</section>
				<section className="px-40">
					<Calendar calendar={calendarOab2} />
				</section>
				<section>
					<CategoryTabs
						mapItems={categoryEnumOAB2}
						defaultValue={categoryEnumOAB2[0].id}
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
			</div>
		</div>
	);
}
