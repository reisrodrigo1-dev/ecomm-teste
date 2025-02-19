import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Eye, EyeClosed } from "@phosphor-icons/react/dist/ssr";
import React, { useState } from "react";

const PasswordInput = React.forwardRef<
	HTMLInputElement,
	React.ComponentProps<"input">
>(({ className, ...props }, ref) => {
	const [isView, setIsView] = useState(false);
	return (
		<div className="flex items-center rounded-md border border-input bg-background ring-offset-background focus-within:ring-1 focus-within:ring-accent-primary focus-within:ring-offset-2 focus-visible:ring-offset-2 focus-within:focus-visible:outline-hidden">
			<Input
				ref={ref}
				{...props}
				className={cn(
					"border-0 focus-visible:ring-0 focus-visible:ring-offset-0",
					className,
				)}
				type={isView ? "text" : "password"}
			/>
			{isView && (
				<Eye
					className="mx-2 cursor-pointer"
					onClick={() => setIsView(!isView)}
				/>
			)}
			{!isView && (
				<EyeClosed
					className="mx-2 cursor-pointer"
					onClick={() => setIsView(!isView)}
				/>
			)}
		</div>
	);
});

export { PasswordInput };
