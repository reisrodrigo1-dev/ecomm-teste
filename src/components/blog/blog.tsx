"use client";

import { useBlog } from "@/services/client/service-blog-client";
import { CircleNotch } from "@phosphor-icons/react/dist/ssr";
import { Suspense } from "react";
import { Spinner } from "../special/spinner";
import { BlogCard } from "./blog-card";

interface BlogProps {
	title?: string;
}

const Blog = ({ title = "Últimas Notícias" }: BlogProps) => {
	const { data: posts, error, isLoading } = useBlog();

	if (error) {
		return <p>{error.message}</p>;
	}

	return (
		<div className="col contain w-full items-center justify-center gap-10 rounded-xl bg-accent p-10">
			<h2 className="font-bold text-2xl text-muted-foreground">{title}</h2>

			<div className="col w-full justify-evenly gap-10 md:flex-row ">
				{isLoading && (
					<div className="flex w-full justify-center">
						<Spinner />
					</div>
				)}
				{posts?.map((post) => (
					<BlogCard
						key={post.id}
						content={post.excerpt.rendered}
						link={post.slug}
						title={post.title.rendered}
						image={post.image}
					/>
				))}
			</div>
		</div>
	);
};

export { Blog };
