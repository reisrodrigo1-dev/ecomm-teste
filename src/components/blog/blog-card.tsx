import { blogUrl } from "@/constants/blog";
import Image from "next/image";
import Link from "next/link";
import purify from "sanitize-html";
import { Button } from "../ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "../ui/card";

interface BlogCardProps {
	image: string;
	title: string;
	content: string;
	link: string;
}

const BlogCard = ({ content, image, link, title }: BlogCardProps) => {
	const htmlPurified = purify(content, {});

	return (
		<Card className="col w-full max-w-sm items-center overflow-hidden rounded-xl transition-all duration-200 hover:shadow-md">
			<CardHeader className="w-full p-0">
				<picture className="relative aspect-square h-[200px] w-full">
					<Image
						className="w-full"
						alt={title}
						src={image}
						fill
						loading="lazy"
						priority={false}
					/>
				</picture>
				<CardTitle className="sr-only">{title}</CardTitle>
				<CardDescription className="sr-only">{content}</CardDescription>
			</CardHeader>
			<CardContent className="col max-w-2xl gap-10 pt-5">
				<CardTitle className="text-center text-muted-foreground">
					{title}
				</CardTitle>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: <purified html> */}
				<div dangerouslySetInnerHTML={{ __html: htmlPurified }} />
			</CardContent>

			<CardFooter className="flex w-full justify-end">
				<Button
					variant={"outline"}
					asChild
				>
					<Link
						target="_blank"
						href={`${blogUrl}${link}`}
					>
						Leia mais
					</Link>
				</Button>
			</CardFooter>
		</Card>
	);
};

export { BlogCard, type BlogCardProps };
