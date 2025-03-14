import { BlogRender } from "@/components/blog/blog-render";
import { TestimonyCarousel } from "@/components/testimony/testimony-carousel";
import type { ReactNode } from "react";

export default function CourseLayout({ children }: { children: ReactNode }) {
	return (
		<div className="col w-full items-center justify-center">
			{children}
			<section className="wrapper items-center gap-10">
				<BlogRender />
				<TestimonyCarousel />
			</section>
		</div>
	);
}
