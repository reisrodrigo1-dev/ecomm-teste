import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import { CategoryIds } from "@/constants/categories-data";
import {
	buttonEventData,
	categoriesEvent,
} from "@/constants/events/events-data";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
	title: "Revisão Detona OAB",
};

export default function EventsPage() {
	notFound();
	return (
		<div className="col h-full min-h-screen w-full items-center bg-gradient-to-br from-event-primary to-event-secondary">
			<BannerCarouselRender id={BannerId.EVENT} />
			<div className="contain col w-max items-center justify-center gap-10 py-10">
				<CategoryTabs
					textColor="text-white"
					mapItems={categoriesEvent}
					defaultValue={CategoryIds.OAB_EVENT.toString()}
				>
					{({ id, urlkey }) => (
						<ProductCarouselRender
							categoryUrlKey={urlkey}
							category={id}
						/>
					)}
				</CategoryTabs>
				<Link
					target="_blank"
					href={buttonEventData.link}
					className="transitions flex w-full justify-center rounded bg-[#10BDC4] p-4 font-black text-3xl text-muted hover:brightness-90"
				>
					{buttonEventData.text}
				</Link>
			</div>
		</div>
	);
}
