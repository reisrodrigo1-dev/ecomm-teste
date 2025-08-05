import { Blog } from "@/components/blog/blog";
import { TestimonyCarousel } from "@/components/testimony/testimony-carousel";
import { blogByUrl } from "@/constants/blog.data";
import { headers } from "next/headers";
import type { ReactNode } from "react";

export default async function CourseLayout({
	children,
}: { children: ReactNode }) {
	const headerList = await headers();
	const pathSegment = headerList.get("x-pathname")?.split("/").pop();

	const tag = pathSegment && blogByUrl[pathSegment];

	return (
		<div className="col w-full items-center justify-center">
			{children}
			<section className="contain col mt-20 items-center gap-20 pb-20">
				<Blog tags={tag} />
				<TestimonyCarousel />
			</section>
		</div>
	);
}
