"use client";
import { cn } from "@/lib/utils";
import { Separator } from "@radix-ui/react-separator";
import type { ReactNode } from "react";

interface HelpCardProps {
	title: string;
	children: ReactNode;
	className?: string;
}

const HelpCard = ({ children, className, title }: HelpCardProps) => {
	return (
		<div
			className={cn(
				"col gap-2 border border-accent-foreground/25 p-5 shadow-sm",
				className,
			)}
		>
			<h2 className="text-center font-medium text-xl">{title}</h2>
			<Separator className="h-0.5 bg-black" />
			<div className="col mt-2 gap-2 text-lg">{children}</div>
		</div>
	);
};

export { HelpCard, type HelpCardProps };
