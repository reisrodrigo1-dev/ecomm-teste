"use client";
import type { ReactNode } from "react";
import DATA from "../../data/nav-constants.json";
import { Button, buttonVariants } from "../ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "../ui/tooltip";

interface CustomTooltipProps {
	children: ReactNode;
	content: string;
}

const CustomTooltip = ({ children, content }: CustomTooltipProps) => {
	return (
		<TooltipProvider delayDuration={100}>
			<Tooltip>
				<TooltipTrigger
					className={buttonVariants({
						variant: "secondary",
						className: "[&>svg]:size-4",
					})}
				>
					{children}
				</TooltipTrigger>

				<TooltipContent className="max-w-[300px] rounded-lg border-none bg-[#2B3445]/80 shadow-none">
					<div className="group-active:animate-ping group-active:bg-slate-300/20" />
					<p className="text-white text-xs">{content}</p>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
};

export { CustomTooltip, type CustomTooltipProps };
