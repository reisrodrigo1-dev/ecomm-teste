import { fetchBlog } from "@/services/service-blog";
import { BlogCard } from "./blog-card";
import type { BlogTags } from "@/constants/blog.data";

const BlogRenderCards = async ({
	isDarkBackground,
	tags,
}: { isDarkBackground?: boolean; tags?: BlogTags | "" | undefined | null }) => {
	const posts = await fetchBlog({ tags });

	const firstPost = posts?.[0];
	const secondPosts = posts?.slice(1, 3);

	return (
		<div className="col size-full items-center gap-10 xl:h-[520px] xl:flex-row xl:items-start">
			<div className="h-full xl:max-w-[600px] 2xl:max-w-none">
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
			</div>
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
