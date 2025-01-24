import { BreadcrumbsProduct } from "@/components/breadcrumbs/breadcrumbs-product";
import { CourseOabPage } from "@/components/course/course-oab-page";
import { ProductHeader } from "@/components/product/header/product-header";
import { CategoryNames } from "@/data/course-data";
import { getSingleProductBySlug } from "@/services/service-products";

export default async function OabProductPage({
	params,
}: { params: Promise<{ urlkey: string }> }) {
	const { urlkey } = await params;
	const product = await getSingleProductBySlug(urlkey);

	if (!product) return;

	return <CourseOabPage product={product} />;
}
