import { Blog } from "./blog";

const BlogRender = ({ title }: { title?: string }) => {
	// const blog = await fetchBlog();

	return (
		// <Suspense fallback={<Spinner />}>
		<Blog
			// posts={blog}
			title={title}
		/>
		// </Suspense>
	);
};

export { BlogRender };
