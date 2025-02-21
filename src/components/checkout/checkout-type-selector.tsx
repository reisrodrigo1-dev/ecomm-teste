import { cn } from "@/lib/utils";
import type { Icon } from "@phosphor-icons/react/dist/lib/types";
import Image from "next/image";
import type { InputHTMLAttributes } from "react";
import type {
	FieldValues,
	Path,
	RegisterOptions,
	UseFormRegister,
} from "react-hook-form";

interface CheckoutTypeSelectorProps<T extends FieldValues>
	extends InputHTMLAttributes<HTMLInputElement> {
	name: Path<T>;
	register: UseFormRegister<T>;
	img?: {
		name: string;
		src: string;
	};
	Icon?: Icon;

	value: string;
	label: string;
}

const CheckoutTypeSelector = <T extends FieldValues>({
	Icon,
	img,
	name,
	register,
	label,
	value,
	className,
	...rest
}: CheckoutTypeSelectorProps<T>) => {
	return (
		<label
			className={cn(
				"peer/teste flex w-max cursor-pointer items-center gap-5 rounded-lg border p-3 transition-colors duration-200 hover:bg-accent-primary/5 has-checked:border-accent-primary/20 has-checked:bg-accent-primary/10",
				className,
			)}
		>
			<input
				value={value}
				type="radio"
				className="peer sr-only"
				{...register(name)}
			/>
			<span className="size-3 rounded-full outline-hidden ring ring-neutral-400/40 ring-offset-2 ring-offset-background peer-checked:bg-accent-primary" />
			<p>{label}</p>
			{img?.src && (
				<picture>
					<Image
						alt={img.name}
						width={24}
						height={24}
						src={img.src}
					/>
				</picture>
			)}
			{Icon && <Icon size={24} />}
		</label>
	);
};

export { CheckoutTypeSelector, type CheckoutTypeSelectorProps };
