import { blogUrl } from "@/constants/blog";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import purify from "sanitize-html";

interface BlogCardProps {
	image: string;
	title: string;
	content: string;
	link: string;
	type: "first" | "second";
}

const BlogCard = ({ content, image, link, title, type }: BlogCardProps) => {
	const htmlPurified = purify(content);

	return (
		<Link
			target="_blank"
			href={blogUrl + link}
			className={cn(
				"col hover: gap-5 rounded-xl p-5 transition-all duration-200 hover:bg-accent-foreground/10",
				type === "first" && "h-full flex-1 gap-10 ",
				type === "second" && "flex-row",
			)}
		>
			<picture
				className={cn(
					"relative aspect-square max-h-[200px] w-full overflow-hidden rounded-xl shadow-black/20 shadow-md",
					type === "second" && "w-[300px]",
				)}
			>
				<Image
					alt={title}
					src={image}
					fill
					className=""
					loading="lazy"
					priority={false}
				/>
			</picture>
			<div className={cn("col gap-4", type === "second" && "max-w-[400px]")}>
				<h1 className="break-keep text-justify font-bold text-2xl text-muted-foreground leading-[1]">
					{title}
				</h1>
				<p
					className="text-justify"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
					dangerouslySetInnerHTML={{ __html: htmlPurified }}
				/>
			</div>
		</Link>
	);
};

export { BlogCard, type BlogCardProps };
