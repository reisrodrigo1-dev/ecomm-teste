import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { CourseCarouselVideo } from "@/components/courses/course-carousel-video";
import { CourseCta } from "@/components/courses/course-cta";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import {
	categoriesOab,
	categoryEnumOAB,
	oabVideos,
} from "@/constants/oab/oab-data";
import type { Metadata } from "next";

import { Suspense } from "react";

export const metadata: Metadata = {
	title: "Preparação Completa para a Prova da OAB 1ª Fase",
	description:
		"Prepare-se de forma intensiva e eficaz para a 1ª Fase da Prova da OAB com o Meu Curso. Sucesso garantido na sua jornada jurídica. Inscreva-se!",
};

export default function CourseOab1Page() {
	return (
		<div>
			<BannerCarouselRender id={BannerId.OAB1} />
			<div className="col wrapper gap-20 ">
				<section>
					<CourseCta
						title="Prova OAB: 1ª fase é no MeuCurso!"
						description="Passar no Exame de Ordem depende não apenas de conteúdo, mas de uma metodologia que reúna uma lógica de disciplinas e temas essenciais e um estudo com saber + treino + revisão !"
						button={{ link: "#cursos", title: "QUERO COMEÇAR MEUS ESTUDOS!" }}
						video={{
							title: "OAB 1 FASE",
							url: "https://www.youtube.com/embed/PDt2tNaWe6E?si=3bH2fkjrHcidbJJS",
						}}
					/>
				</section>
				<section>
					<CategoryTabs
						mapItems={categoryEnumOAB}
						defaultValue={categoriesOab.EXAME43.id.toString()}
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
				<section className="col items-center gap-20">
					<h3 className="font-bold text-4xl">
						Por onde começar a preparação...
					</h3>
					<CourseCarouselVideo videos={oabVideos} />
				</section>
			</div>
		</div>
	);
}
