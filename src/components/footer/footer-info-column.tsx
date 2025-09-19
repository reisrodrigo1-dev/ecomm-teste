import { cn } from "@/lib/utils";
import Link from "next/link";

interface FooterInfoColumnProps {
	title: string;
	titleLink?: string;
	infos: InfoChild[];
	className?: string;
}

const FooterInfoColumn = ({
	infos,
	title,
	titleLink,
	className,
}: FooterInfoColumnProps) => {
	return (
		<div className={cn("col gap-3", className)}>
			<h3 className={cn("font-semibold", titleLink && "hover:brightness-75")}>
				{titleLink && <Link href={titleLink}>{title}</Link>}
				{!titleLink && title}
			</h3>
			<div>
				{infos.map((item) => (
					<h4
						key={item.infoTitle}
						className={cn(
							"flex gap-2 font-medium text-xs",
							item.infoLink && "hover:brightness-75",
						)}
					>
						{item.infoLink && (
							<Link
								target={item.openNewTab ? "_blank" : "_self"}
								href={item.infoLink}
							>
								{item.infoTitle}
							</Link>
						)}
						{!item.infoLink && item.infoTitle}
					</h4>
				))}
			</div>
		</div>
	);
};

export { FooterInfoColumn, type FooterInfoColumnProps };
