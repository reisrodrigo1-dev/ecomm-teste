import { Checkbox } from "@/components/ui/checkbox";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import type { HTMLInputTypeAttribute, InputHTMLAttributes } from "react";
import type { Control, FieldValues, Path } from "react-hook-form";

interface InputCheckboxCustomProps<T extends FieldValues>
	extends InputHTMLAttributes<HTMLInputElement> {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	placeholder?: string;
	type?: HTMLInputTypeAttribute;
	className?: string;
}

const InputCheckboxCustom = <T extends FieldValues>({
	control,
	name,
	disabled,
	className,
	label,
	...props
}: InputCheckboxCustomProps<T>) => {
	return (
		<FormField
			control={control}
			name={name}
			disabled={disabled}
			render={({ field }) => (
				<FormItem className={cn(className)}>
					<div className="flex items-center gap-2">
						<FormControl>
							<Checkbox
								checked={field.value}
								onCheckedChange={field.onChange}
							/>
						</FormControl>
						<FormLabel>{label}</FormLabel>
					</div>
					<FormMessage />
				</FormItem>
			)}
		/>
	);
};

export { InputCheckboxCustom, type InputCheckboxCustomProps };
