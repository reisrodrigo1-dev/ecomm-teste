 import { AccordionMarkdown } from "@/components/accordion/accordion-markdown";
import { Blog } from "@/components/blog/blog";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { Button } from "@/components/ui/button";
import { CategoryIds } from "@/constants/categories-data";
import { enamData } from "@/constants/enam/enam-data";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Exame Nacional da Magistratura ",
};

const bannerUrl = "/banner_enam.webp";

export default function EnamPage() {
	return (
		<div className="col w-full items-center bg-course-enam-primary">
			<h1 className="sr-only">Exame Nacional da Magistratura</h1>
			<Image
				alt="Seu passaporte para a Magistratura"
				src={bannerUrl}
				width={1232}
				height={465}
			/>
			<div className="wrapper col max-w-7xl items-center gap-20 p-5 ">
				<section className="col justify-center gap-10 md:flex-row">
					<div className="flex-1">
						<p className="text-justify font-poppins text-white text-xl">
							Desenvolvido especialmente para bacharéis em Direito que almejam a
							carreira judicial, nosso curso oferece uma preparação completa e
							eficaz para o Exame Nacional da Magistratura. Com aulas online e
							presencial, simulados realistas e material didático atualizado,
							você terá tudo o que precisa para dominar as disciplinas e
							garantir sua aprovação.
						</p>
						<div className="col mt-5 flex gap-5 md:flex-row">
							{enamData.buttons.map((item) => (
								<Button
									key={item.link}
									className="rounded-full bg-course-enam-secondary"
								>
									<Link
										className="text-course-enam-primary"
										href={item.link}
									>
										{item.text}
									</Link>
								</Button>
							))}
						</div>
					</div>
					<iframe
						className="aspect-video max-w-150 flex-1 rounded-lg"
						height="auto"
						src="https://www.youtube.com/embed/rn5Q82pWTqA?si=SvThW9_55hm_nJdJ"
						title="YouTube video player"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					/>
				</section>
				<div className="col items-center justify-evenly gap-10 rounded-2xl border-2 border-course-enam-secondary p-20 text-center text-course-enam-secondary md:flex-row">
					{enamData.infos.map((item) => (
						<div
							key={item.id}
							className="col center"
						>
							<h2 className="font-bold text-7xl">{item.title}</h2>
							<h3 className="font-semibold text-3xl">{item.subtitle}</h3>
							<span className="text-white text-xs">{item.description}</span>
						</div>
					))}
				</div>
				<ProductCarouselRender
					categoryUrlKey={"enam"}
					category={CategoryIds.CONT_ENAM}
				/>
				<Blog isDarkBackground />
				<AccordionMarkdown
					className="w-full text-white"
					items={enamData.accordion}
				/>
			</div>
		</div>
	);
}
