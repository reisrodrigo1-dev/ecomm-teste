import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { HTMLInputTypeAttribute, InputHTMLAttributes } from "react";
import type { Control, FieldValues, Path } from "react-hook-form";

interface InputFormCustomProps<T extends FieldValues>
	extends InputHTMLAttributes<HTMLInputElement> {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	placeholder?: string;
	type?: HTMLInputTypeAttribute;
	className?: string;
}

const InputFormCustom = <T extends FieldValues>({
	control,
	name,
	label,
	placeholder,
	className,
	type = "text",
	disabled,
	...rest
}: InputFormCustomProps<T>) => {
	return (
		<FormField
			control={control}
			name={name}
			disabled={disabled}
			render={({ field }) => (
				<FormItem className={cn(className)}>
					<div>
						<FormLabel>{label}</FormLabel>
						<FormControl>
							<Input
								type={type}
								placeholder={placeholder}
								{...field}
								{...rest}
							/>
						</FormControl>
					</div>
					<FormMessage className=" text-[9px] text-red-800" />
				</FormItem>
			)}
		/>
	);
};

export { InputFormCustom, type InputFormCustomProps };
