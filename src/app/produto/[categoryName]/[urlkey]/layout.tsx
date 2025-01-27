import { AtualizacaoPage } from "@/components/pages/atualizacao-page";
import { CourseOabPage } from "@/components/pages/oab-page";
import { CourseOab2Page } from "@/components/pages/oab2-page";
import { CategoryNames, CategoryUrlKey } from "@/data/course-data";
import { getSingleProductBySlug } from "@/services/service-products";
import type { ReactElement, ReactNode } from "react";

interface IProductLayout {
	oab: ReactElement;
	pos: ReactElement;
	oab2: ReactElement;
	concursos: ReactElement;
	atualizacao: ReactElement;
	children: ReactNode;
	params: Promise<{ categoryName: string; urlkey: string }>;
}

export default async function ProductLayout({
	atualizacao,
	children,
	concursos,
	oab,
	oab2,
	pos,
	params,
}: IProductLayout) {
	let content: ReactElement | null;
	const { categoryName, urlkey } = await params;

	const product = await getSingleProductBySlug(urlkey);

	switch (categoryName) {
		case CategoryUrlKey.OAB:
			content = <CourseOabPage product={product} />;
			break;
		case CategoryUrlKey.OAB2:
			content = <CourseOab2Page product={product} />;
			break;
		case CategoryUrlKey.CONT:
			content = <CourseOabPage product={product} />;
			break;
		case CategoryUrlKey.POS:
			content = <CourseOabPage product={product} />;
			break;
		case CategoryUrlKey.PRACT:
			content = <AtualizacaoPage product={product} />;
			break;
		default:
			content = null;
	}

	return <div>{content ?? ""}</div>;
}
