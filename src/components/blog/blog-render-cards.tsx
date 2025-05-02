import { fetchBlog } from "@/services/service-blog";
import { BlogCard } from "./blog-card";
import { cn } from "@/lib/utils";

const BlogRenderCards = async ({
	isDarkBackground,
}: { isDarkBackground?: boolean }) => {
	const posts = await fetchBlog();
	const firstPost = posts?.[0];
	const secondPosts = posts?.slice(1, 3);
	return (
		<div className="col size-full items-center gap-10 xl:h-[520px] xl:flex-row xl:items-start">
			{firstPost && (
				<BlogCard
					isDarkBackground={isDarkBackground}
					type="first"
					content={firstPost.excerpt.rendered}
					link={firstPost.slug}
					title={firstPost.title.rendered}
					image={firstPost.image}
				/>
			)}
			<div className="col size-full items-center gap-5 xl:items-start">
				{secondPosts?.map((post) => (
					<BlogCard
						isDarkBackground={isDarkBackground}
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
	);
};

export { BlogRenderCards };
