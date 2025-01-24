// import { BuyComponent } from "@/components/products/buy-component";
import { CourseOabPage } from "@/components/course/course-oab-page";
import { CourseOab2Page } from "@/components/course/course-oab2-page";
import { CategoryIds, FrontendId } from "@/data/course-data";
import { getSingleProductBySlug } from "@/services/service-products";
import type { ReactNode } from "react";
import type React from "react";

export default async function ({
	params,
}: {
	children: ReactNode;
	concursos: ReactNode;
	oab: React.ReactNode;
	oab2fase: React.ReactNode;
	params: { urlkey: string };
}) {
	const { urlkey } = await params;
	const data = await getSingleProductBySlug(urlkey);

	let content: ReactNode;
	switch (Number(data?.ApiEcommerceFrontEndTypes)) {
		case FrontendId.OAB:
			content = <CourseOabPage product={data} />;
			break;
		case FrontendId.OAB2:
			content = <CourseOab2Page product={data} />;
			break;
		case FrontendId.POS:
			content = <CourseOab2Page product={data} />;
			break;
		case FrontendId.CONT:
			break;
		case FrontendId.PRACT:
			content = <CourseOab2Page product={data} />;
			break;
	}

	return <>{content}</>;
}
