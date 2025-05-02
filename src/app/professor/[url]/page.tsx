import { ProductCarousel } from "@/components/product/carousel/product-carousel";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { ProfessorBanner } from "@/components/teacher/professor-page/professor-banner";
// import { ProfessorHeader } from "@/components/professor/professor-header";
import type { Metadata } from "next";
import { cache } from "react";
import sanitize from "sanitize-html";
import { getProfessorByUrl } from "@/services/service-professor";

interface ProfessorDetailProps {
	params: Promise<{ url: string }>;
}

const getProfessor = cache(async (url: string) => {
	return await getProfessorByUrl({ url });
});

export async function generateMetadata({
	params,
}: ProfessorDetailProps): Promise<Metadata> {
	const { url } = await params;
	const professor = await getProfessor(url);

	return {
		title: `${professor.Name} | MeuCurso`,
		description: professor.Description,
		openGraph: {
			images: [{ url: professor.BannerSmallURL }],
		},
	};
}

export default async function ProfessorDetailsPage({
	params,
}: { params: Promise<{ url: string }> }) {
	const { url } = await params;
	const professor = await getProfessor(url);

	const marketplace = professor.MarketplaceLandingPageSections?.filter(
		(nav) => nav?.MarketplaceLandingPageSectionTypeId === 1,
	)[0];

	const sanitizedDescription = sanitize(professor.Description);

	return (
		<div className="col mt-25 items-center">
			{/* <ProfessorHeader
				bgColor={marketplace.BackgroundColor}
				fontColor={marketplace.FontColor}
				name={professor.Name}
				logo={professor.ProfileImageURL}
			/> */}
			<ProfessorBanner
				name={professor.Name}
				img={{
					large: professor.BannerLargeURL,
					small: professor.BannerSmallURL,
				}}
			/>
			<section className="contain border-b py-15">
				<div className="col gap-2 ">
					<h1 className="col text-3xl">
						{professor.Name}
						<span
							className="h-0.5 w-full"
							style={{ backgroundColor: marketplace.BackgroundColor }}
						/>
					</h1>
					<h2
						className="text-justify font-thin"
						// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
						dangerouslySetInnerHTML={{ __html: sanitizedDescription }}
					/>
				</div>
			</section>
			<section
				className="py-10"
				id="cursos"
			>
				{professor.Products.length > 0 && (
					<ProductCarousel
						categoryUrl={professor.MarketplaceProducts}
						categoryName="Cursos"
						products={professor.Products}
					/>
				)}
			</section>
		</div>
	);
}
