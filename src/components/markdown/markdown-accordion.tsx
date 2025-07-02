import { memo } from "react";
import ReactMarkDown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownAccordionProps {
	content: string;
	className?: string;
}

const MarkdownAccordion = memo(
	({ content, className }: MarkdownAccordionProps) => {
		return (
			<div className="markdown">
				<ReactMarkDown
					remarkPlugins={[remarkGfm]}
					components={{
						h3: ({ children }) => (
							<h1 className="font-bold text-base">{children}</h1>
						),
						p: ({ children }) => <p className="text-base">{children}</p>,
						ol: ({ children }) => (
							<ol className="list-decimal pl-3">{children}</ol>
						),
						ul: ({ children }) => (
							<ul className="list-disc pl-3">{children}</ul>
						),
					}}
				>
					{content}
				</ReactMarkDown>
			</div>
		);
	},
);

export { MarkdownAccordion };
