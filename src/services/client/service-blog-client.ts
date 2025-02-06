import { useQuery } from "@tanstack/react-query";
import { fetchBlog } from "../service-blog";

const useBlog = () =>
	useQuery<BlogPost[]>({
		queryKey: ["blog-posts"],
		queryFn: fetchBlog,
	});

export { useBlog };
