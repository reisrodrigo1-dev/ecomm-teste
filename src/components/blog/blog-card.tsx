import { meuCursoLinks } from "@/constants/links";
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

const FALLBACK_IMAGE = "/logos/meu_curso_logo.png";

const BlogCard = ({ content, image, link, title, type }: BlogCardProps) => {
	const htmlPurified = purify(content);

	return (
		<Link
			target="_blank"
			href={meuCursoLinks.blog + link}
			className={cn(
				"col items-center gap-5 rounded-xl transition-all duration-200 hover:bg-accent-foreground/10 sm:p-5 md:items-start",
				type === "first" && "h-full max-w-[600px] gap-10",
				type === "second" && "md:flex-row",
			)}
		>
			<picture
				className={cn(
					"relative aspect-square h-[200px] w-full overflow-hidden rounded-xl shadow-black/20 shadow-md",
					type === "first" && "max-[300px] md:w-[550px]",
					type === "second" && "max-[300px] md:w-[250px]",
				)}
			>
				<Image
					alt={title}
					src={image ?? FALLBACK_IMAGE}
					fill
					loading="lazy"
					priority={false}
				/>
			</picture>
			<div
				className={cn(
					"col flex max-w-[250px] gap-4 md:max-w-none",
					type === "second" && "md:max-w-[400px]",
				)}
			>
				<h1 className="break-keep text-justify font-bold text-2xl text-muted-foreground leading-[1]">
					{title}
				</h1>
				<span
					className="text-justify"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
					dangerouslySetInnerHTML={{ __html: htmlPurified }}
				/>
			</div>
		</Link>
	);
};

export { BlogCard, type BlogCardProps };
