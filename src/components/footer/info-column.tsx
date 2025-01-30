import { cn } from "@/lib/utils";
import Link from "next/link";

interface InfoColumnProps {
	title: string;
	titleLink?: string;
	infos: InfoChild[];
	className?: string;
}

const InfoColumn = ({
	infos,
	title,
	titleLink,
	className,
}: InfoColumnProps) => {
	return (
		<div className={cn("col gap-3", className)}>
			<h3 className={cn("font-semibold",
				titleLink && "hover:brightness-75"

			)}>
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
							<Link href={item.infoLink}>{item.infoTitle}</Link>
						)}
						{!item.infoLink && item.infoTitle}
					</h4>
				))}
			</div>
		</div>
	);
};

export { InfoColumn, type InfoColumnProps };
