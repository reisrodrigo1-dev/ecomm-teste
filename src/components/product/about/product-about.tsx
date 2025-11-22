"use client"
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import sanitize from "sanitize-html";

interface ProductAboutProps {
	description: string;
}

const ProductAbout = ({ description }: ProductAboutProps) => {
	const sanitized = sanitize(description);
	const [completeAbout, setCompleteAbout] = useState(false)

	return (
		<article className="col gap-10 text-wrap md:max-w-[650px]">
			<h2 className="text-center font-extrabold text-3xl text-muted-foreground md:text-start">
				Sobre o curso
			</h2>
			<div>

			<div
				// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
				dangerouslySetInnerHTML={{ __html: sanitized }}
				suppressHydrationWarning
				className={cn("[&_a]:text-blue-800 [&_a]:underline [&_a]:hover:text-blue-950 text-ellipsis line-clamp-20", completeAbout && "line-clamp-none")}
				/>
				<Button className="w-max font-bold text-lg p-0" onClick={() => setCompleteAbout(!completeAbout)} variant={"link"}>
					{!completeAbout ? "Ver mais" : "Ver menos"}
				</Button>
			</div>
		</article>
	);
};

export { ProductAbout, type ProductAboutProps };
