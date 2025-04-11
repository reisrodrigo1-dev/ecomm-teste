import { meuCursoLinks } from "@/constants/links";
import Link from "next/link";
import { Suspense } from "react";
import { BlogRenderCards } from "./blog-render-cards";
import { BlogSkeleton } from "./blog-skeleton";

interface BlogProps {
	title?: string;
}

const Blog = ({ title = "Acompanhe as últimas noticias" }: BlogProps) => {
	return (
		<div className="col contain w-full gap-10">
			<div className="col">
				<h2 className="font-bold text-4xl text-muted-foreground">{title}</h2>
				<h3 className="text-lg">
					Acesse o Blog do MeuCurso e fique sempre atualizado
				</h3>
			</div>
			<Suspense fallback={<BlogSkeleton />}>
				<BlogRenderCards />
			</Suspense>
			<Link
				className="group flex w-max items-center rounded-xl bg-accent p-4 font-bold text-xl transition-all duration-300 hover:bg-accent-foreground/10"
				href={meuCursoLinks.blog}
				target="_blank"
			>
				Acesse o blog
			</Link>
		</div>
	);
};

export { Blog };
