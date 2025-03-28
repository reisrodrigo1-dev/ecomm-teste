"use client";
import { meuCursoLinks } from "@/constants/links";
import Link from "next/link";
import { BlogCard } from "./blog-card";
import { useQuery } from "@tanstack/react-query";
import { fetchBlog } from "@/services/service-blog";
import { Skeleton } from "../ui/skeleton";

interface BlogProps {
	title?: string;
	// posts?: BlogPost[];
}

const Blog = ({
	title = "Acompanhe as últimas noticias",
	// posts,
}: BlogProps) => {
	const { data: posts, isLoading } = useQuery({
		queryKey: ["query-blog"],
		queryFn: () => fetchBlog(),
	});

	const firstPost = posts?.[0];
	const secondPosts = posts?.slice(1, 3);

	if (!posts && !isLoading) return;
	return (
		<div className="col contain w-full gap-10 p-0">
			<div className="col">
				<h2 className="font-bold text-4xl text-muted-foreground">{title}</h2>
				<h3 className="text-lg">
					Acesse o Blog do MeuCurso e fique sempre atualizado
				</h3>
			</div>
			<div className="col w-full items-center gap-10 xl:flex-row xl:items-start">
				{isLoading && <Skeleton className="size-40" />}

				{firstPost && (
					<BlogCard
						type="first"
						content={firstPost.excerpt.rendered}
						link={firstPost.slug}
						title={firstPost.title.rendered}
						image={firstPost.image}
					/>
				)}
				<div className="col w-max gap-10">
					{secondPosts?.map((post) => (
						<BlogCard
							type="second"
							key={post.id}
							content={post.excerpt.rendered}
							link={post.slug}
							title={post.title.rendered}
							image={post.image}
						/>
					))}
				</div>
			</div>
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
