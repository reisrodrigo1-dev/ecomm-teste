import type * as React from "react";

import { cn } from "@/lib/utils";

type Value = { valueLength?: string | number };

type TextareaProps = React.ComponentProps<"textarea"> & Value;

function Textarea({ className, valueLength, ...props }: TextareaProps) {
	return (
		<div className="col relative w-full">
			<textarea
				data-slot="textarea"
				className={cn(
					"field-sizing-content flex min-h-35 w-full rounded-md border border-input bg-transparent px-3 pt-2 pb-7 text-base shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-accent-primary focus-visible:ring-[1px] focus-visible:ring-accent-primary/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
					className,
				)}
				{...props}
			/>
			{props.maxLength && props.maxLength >= 1 && (
				<p className="absolute bottom-2 left-3 text-muted-foreground/25 text-xs">
					{valueLength || 0}/{props.maxLength}
				</p>
			)}
		</div>
	);
}

export { Textarea };
