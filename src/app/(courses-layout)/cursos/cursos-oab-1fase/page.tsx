import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Calendar } from "@/components/calendar/calendar";
import { CourseCarouselVideo } from "@/components/courses/course-carousel-video";
import { CourseCta } from "@/components/courses/course-cta";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { TeacherCategoryRender } from "@/components/teacher/teacher-categories/teacher-category-render";
import { BannerId } from "@/constants/banners-data";
import {
	calendarOab,
	categoryEnumEvents,
	categoryEnumOAB,
	oabVideos,
} from "@/constants/oab/oab-data";
import { primeiraFaseData } from "@/constants/pages";

import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Preparação Completa para a Prova da OAB 1ª Fase",
	description:
		"Prepare-se de forma intensiva e eficaz para a 1ª Fase da Prova da OAB com o Meu Curso. Sucesso garantido na sua jornada jurídica. Inscreva-se!",
};

export default async function CourseOab1Page() {
	return (
		<div className="col w-full items-center">
			<h1 className="sr-only">
				Preparação Completa para a Prova da OAB 1ª Fase
			</h1>
			<BannerCarouselRender id={BannerId.OAB1} />
			<div className="col wrapper gap-20">
				<section>
					<CourseCta
						title={primeiraFaseData.title}
						description={primeiraFaseData.description}
						button={{ link: "#cursos", title: "QUERO COMEÇAR MEUS ESTUDOS!" }}
						video={{
							title: "OAB 1 FASE",
							url: "https://www.youtube.com/embed/0YnUTzNMovg",
						}}
					/>
				</section>
				<section className="col justify-between gap-10 md:flex-row">
					<Calendar
						title="Cronograma MeuCurso - 45º Exame de Ordem (Cursos)"
						calendar={calendarOab.cronograma}
					/>
					<Calendar
						title="Calendário Exame de Ordem - 45º"
						calendar={calendarOab.exame}
					/>
				</section>
				<section className="col">
					<CategoryTabs
						mapItems={categoryEnumOAB}
						defaultValue={categoryEnumOAB[0].id}
					>
						{({ id, urlkey, itemsPerView }) => (
							<ProductCarouselRender
								itemsPerView={itemsPerView}
								categoryUrlKey={urlkey}
								category={id}
							/>
						)}
					</CategoryTabs>
					<CategoryTabs
						mapItems={categoryEnumEvents}
						defaultValue={categoryEnumEvents[0].id}
					>
						{({ id, urlkey, itemsPerView }) => (
							<ProductCarouselRender
								itemsPerView={itemsPerView}
								categoryUrlKey={urlkey}
								category={id}
							/>
						)}
					</CategoryTabs>
				</section>
			</div>
			<TeacherCategoryRender slug={"cronograma180diasextensivooab46online"} />
			<div className="col wrapper gap-20">
				<section>
					<CourseCarouselVideo videos={oabVideos} />
				</section>
			</div>
		</div>
	);
}
