import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { CoursePosCta } from "@/components/courses/course-pos-cta";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import { categoryEnumPOS } from "@/constants/pos/pos-data";
import { Suspense } from "react";

export default function PosGraduacaoCoursePage() {
	return (
		<div className="bg-course-pos-primary">
			<BannerCarouselRender id={BannerId.POS} />

			<div className="wrapper pt-5">
				<section>
					<CategoryTabs
						mapItems={categoryEnumPOS}
						defaultValue={categoryEnumPOS[0].id}
						textColor="text-white"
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
					<CoursePosCta />
				</section>
			</div>
		</div>
	);
}
