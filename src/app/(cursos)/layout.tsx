import { BlogRender } from "@/components/blog/blog-render";
import type { ReactNode } from "react";

export default function CourseLayout({ children }: { children: ReactNode }) {
	return (
		<div>
			{children}
			<section className="wrapper">
				<BlogRender />
			</section>
		</div>
	);
}
