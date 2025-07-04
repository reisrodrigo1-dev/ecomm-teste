import { memo } from "react";
import ReactMarkDown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownExamProps {
    content: string;
    className?: string;
}

const MarkdownExam = memo(
    ({ content, className }: MarkdownExamProps) => {
        return (
            <div className="markdown">
                <ReactMarkDown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        h3: ({ children }) => (
                            <h3 className="font-bold text-base">{children}</h3>
                        ),
                        p: ({ children }) => <p className="text-base">{children}</p>,
                        ol: ({ children }) => (
                            <ol className="list-decimal pl-3">{children}</ol>
                        ),
                        ul: ({ children }) => (
                            <ul className="list-disc pl-3">{children}</ul>
                        ),
                        a: ({ children, href }) => (
                            <a
                                className="text-nowrap font-semibold text-blue-400 underline"
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {children}
                            </a>
                        ),
                    }}
                >
                    {content}
                </ReactMarkDown>
            </div>
        );
    },
);

export { MarkdownExam };
