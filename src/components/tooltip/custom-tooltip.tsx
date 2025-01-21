"use client";
import type { ReactNode } from "react";
import DATA from "../../data/nav-constants.json";
import { Button } from "../ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "../ui/tooltip";

interface CustomTooltipProps {
	children: ReactNode;
	content: string;
	alt?: string;
}

const CustomTooltip = ({ children, content, alt }: CustomTooltipProps) => {
	const { CART, LOGIN_BUTTON } = DATA;

	const handleAction = () => {
		switch (alt) {
			case LOGIN_BUTTON.NAME:
				return alert("login");
			case CART.NAME:
				return alert("carrinho");
			default:
				return null;
		}
	};

	return (
		<TooltipProvider delayDuration={100}>
			<Tooltip>
				<TooltipTrigger asChild>
					<Button
						className=""
						variant={"secondary"}
						size={"icon"}
						aria-description={alt}
						onClick={handleAction}
					>
						<span className="active:animate-ping">{children}</span>
					</Button>
				</TooltipTrigger>
				<TooltipContent className="max-w-[300px] rounded-lg border-none bg-[#2B3445]/80 shadow-none">
					<p className="text-white text-xs">{content}</p>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
};

export { CustomTooltip, type CustomTooltipProps };
