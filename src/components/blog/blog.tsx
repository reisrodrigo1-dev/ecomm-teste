"use client";

import { blogUrl } from "@/constants/blog";
import { useBlog } from "@/services/client/service-blog-client";
import { CaretRight, CircleNotch } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Suspense } from "react";
import { Spinner } from "../special/spinner";
import { Button } from "../ui/button";
import { BlogCard } from "./blog-card";

interface BlogProps {
	title?: string;
}

const Blog = ({ title = "Acompanhe as últimas noticias" }: BlogProps) => {
	const { data: posts, error, isLoading } = useBlog();

	if (error) {
		return <p>{error.message}</p>;
	}

	const firstPost = posts?.[0];
	const secondPosts = posts?.slice(1, 3);

	return (
		<div className="col contain w-full gap-10 p-0">
			<div className="col">
				<h2 className="font-bold text-4xl text-muted-foreground">{title}</h2>
				<h3 className="text-lg">
					Acesse o Blog do MeuCurso e fique sempre atualizado
				</h3>
			</div>
			<div className="col w-full gap-10 md:flex-row ">
				{isLoading && (
					<div className="flex w-full justify-center">
						<Spinner />
					</div>
				)}

				<div className="flex w-full gap-10">
					<div className="h-full max-w-[600px]">
						{firstPost && (
							<BlogCard
								type="first"
								content={firstPost.excerpt.rendered}
								link={firstPost.slug}
								title={firstPost.title.rendered}
								image={firstPost.image}
							/>
						)}
					</div>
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
			</div>
			{!isLoading && (
				<Link
					className="group flex w-max items-center rounded-xl bg-accent p-4 font-bold text-xl transition-all duration-300 hover:bg-accent-foreground/10"
					href={blogUrl}
					target="_blank"
				>
					Acesse o blog
				</Link>
			)}
		</div>
	);
};

export { Blog };
