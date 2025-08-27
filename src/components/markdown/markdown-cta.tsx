import { memo } from "react";
import ReactMarkDown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownCtaProps {
	content: string;
	className?: string;
}

const MarkdownCta = memo(({ content, className }: MarkdownCtaProps) => {
	return (
		<ReactMarkDown
			remarkPlugins={[remarkGfm]}
			components={{
				ul: ({ children }) => <ul className="list-disc pl-3">{children}</ul>,
			}}
		>
			{content}
		</ReactMarkDown>
	);
});

export { MarkdownCta };
