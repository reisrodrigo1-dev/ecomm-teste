"use client";

import sanitize from "sanitize-html";

interface DescriptionProps {
	description: string;
	className?: string;
}

const Description = ({ description, className }: DescriptionProps) => {
	const purifiedHtml = sanitize(description);

	return (
		<div
			className={className}
			// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
			dangerouslySetInnerHTML={{ __html: purifiedHtml }}
		/>
	);
};

export { Description };
