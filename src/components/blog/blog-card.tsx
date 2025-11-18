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
	isDarkBackground?: boolean;
}

const FALLBACK_IMAGE = "/logos/meu_curso_logo.png";

const BlogCard = ({
	content,
	image,
	link,
	title,
	type,
	isDarkBackground,
}: BlogCardProps) => {
	const htmlPurified = purify(content);

	return (
		<Link
			target="_blank"
			href={`${meuCursoLinks.blog}/${link}`}
			className={cn(
				"col h-full max-w-[900px] items-center gap-5 rounded-xl p-5 transition-all duration-200 hover:bg-accent-foreground/10 xl:items-start",
				type === "first" && "w-full gap-10 p-0 pb-5 sm:p-5",
				type === "second" &&
					"w-full p-0 pb-5 sm:p-5 xl:max-w-[750px] xl:flex-row xl:p-0 xl:pl-5 2xl:max-w-[900px]",
			)}
		>
			<picture
				className={cn(
					"relative h-[200px] overflow-hidden rounded-xl bg-neutral-300 shadow-black/20 shadow-md",
					type === "first" && "w-full",
					type === "second" && "w-full self-center 2xl:max-w-[600px]",
				)}
			>
				<Image
					alt={title}
					src={image ?? FALLBACK_IMAGE}
					fill
					className={cn(type === "second" && "object-cover object-center")}
					loading="lazy"
					priority={false}
				/>
			</picture>
			<div
				className={cn(
					"col flex gap-4 md:max-w-none",
					type === "second" && "sm:p-5 xl:max-w-[400px]",
				)}
			>
				<h1
					className={cn(
						"break-keep font-bold text-lg text-muted-foreground leading-none lg:text-justify lg:text-2xl",
						isDarkBackground && "text-muted dark:text-muted-foreground",
					)}
				>
					{title}
				</h1>
				<span
					className={cn("text-justify", isDarkBackground && "text-white")}
					// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
					dangerouslySetInnerHTML={{ __html: htmlPurified }}
				/>
			</div>
		</Link>
	);
};

export { BlogCard, type BlogCardProps };
