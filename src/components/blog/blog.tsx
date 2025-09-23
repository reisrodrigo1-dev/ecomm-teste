import { meuCursoLinks } from "@/constants/links";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";
import { BlogRenderCards } from "./blog-render-cards";
import { BlogSkeleton } from "./blog-skeleton";
import type { BlogTags } from "@/constants/blog.data";

interface BlogProps {
	title?: string;
	isDarkBackground?: boolean;
	tags?: BlogTags | null | undefined | "";
}

const Blog = ({
	tags,
	isDarkBackground,
	title = "Acompanhe as últimas notícias",
}: BlogProps) => {
	return (
		<div className="col contain mb-5 w-full gap-10">
			<div className="col">
				<h2
					className={cn(
						"font-bold text-4xl text-muted-foreground",
						isDarkBackground && "text-white",
					)}
				>
					{title}
				</h2>
				<h3 className={cn("text-lg", isDarkBackground && "text-white")}>
					Acesse o Blog do MeuCurso e fique sempre atualizado
				</h3>
			</div>
			<Suspense fallback={<BlogSkeleton />}>
				<BlogRenderCards
					tags={tags}
					isDarkBackground={isDarkBackground}
				/>
			</Suspense>
			<Link
				className="group flex w-max items-center rounded-xl bg-accent p-4 font-bold text-xl brightness-90 transition-all duration-300 hover:bg-accent-foreground/30"
				href={meuCursoLinks.blog}
				target="_blank"
			>
				Acesse o blog
			</Link>
		</div>
	);
};

export { Blog };
