"use client";
import { cn } from "@/lib/utils";
import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkWAnchorProp = LinkProps & AnchorHTMLAttributes<HTMLAnchorElement>;

interface ActiveLinkProps extends LinkWAnchorProp {
	children: ReactNode;
	hasUnderline?: boolean;
}

const ActiveLink = ({
	children,
	className,
	hasUnderline = false,
	...props
}: ActiveLinkProps) => {
	const pathname = usePathname();
	const isSamePage =
		pathname === props.href ||
		pathname === props.as ||
		pathname.startsWith(props.href.toString());

	return (
		<Link
			className={cn(
				className,
				"group relative",
				isSamePage && "text-accent-primary",
			)}
			{...props}
		>
			{children}
			{hasUnderline && (
				<span
					className={cn(
						"-bottom-0.5 absolute left-0 h-[1px] w-0 bg-foreground transition-all duration-350 group-hover:w-full",
						isSamePage && "w-full bg-accent-primary",
					)}
				/>
			)}
		</Link>
	);
};

export { ActiveLink, type ActiveLinkProps };
