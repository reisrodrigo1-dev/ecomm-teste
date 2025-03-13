import sanitize from "sanitize-html";

interface ProductAboutProps {
	description: string;
}

const ProductAbout = async ({ description }: ProductAboutProps) => {
	const sanitized = sanitize(description);

	return (
		<article className="col max-w-[650px] gap-10">
			<h2 className="font-extrabold text-3xl text-muted-foreground">
				Sobre o curso
			</h2>
			<p
				// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
				dangerouslySetInnerHTML={{ __html: sanitized }}
				suppressHydrationWarning
				className="max-w-4xl [&_a]:text-blue-800 [&_a]:underline [&_a]:hover:text-blue-950"
			/>
		</article>
	);
};

export { ProductAbout, type ProductAboutProps };
