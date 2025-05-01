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
			href={`${meuCursoLinks.blog}/${link}`}
			className={cn(
				"col h-full max-w-[600px] items-center gap-5 rounded-xl p-5 transition-all duration-200 hover:bg-accent-foreground/10 xl:items-start",
				type === "first" && "w-full gap-10 p-0 pb-5 sm:p-5",
				type === "second" &&
					"w-full p-0 pb-5 sm:p-5 xl:max-w-[700px] xl:flex-row xl:p-0 xl:pl-5",
			)}
		>
			<picture
				className={cn(
					"relative h-[200px] w-full overflow-hidden rounded-xl bg-neutral-300 shadow-black/20 shadow-md",
					type === "first" && "md:w-[550px]",
					type === "second" && "lg:w-[550px] xl:size-[210px] self-center ",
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
					"col flex gap-4 md:max-w-none",
					type === "second" && "sm:p-5 xl:max-w-[400px]",
				)}
			>
				<h1 className="break-keep font-bold text-lg text-muted-foreground leading-[1] lg:text-justify lg:text-2xl">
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
