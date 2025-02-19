import type { TCheckoutSchema } from "@/lib/checkout-validation";
import { SelectValue } from "@radix-ui/react-select";
import { useSession } from "next-auth/react";
import { type Control, FieldValues, type Path } from "react-hook-form";
import { FormField, FormItem } from "../ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger } from "../ui/select";

interface InputSelectAddressProps {
	control: Control<TCheckoutSchema>;
	name: Path<TCheckoutSchema>;
	label?: string;
	placeholder?: string;
	className?: string;
}
const InputSelectAddress = ({
	control,
	name,
	className,
	label,
	placeholder,
}: InputSelectAddressProps) => {
	const session = useSession();
	return (
		<FormField
			control={control}
			name={name}
			render={({ field }) => (
				<FormItem className={className}>
					<Select
						onValueChange={field.onChange}
						defaultValue={field.value}
					>
						<SelectTrigger>
							<SelectValue placeholder="Selecione um endereço ativo." />
						</SelectTrigger>
						<SelectContent>
							{session.data?.user.StudentAddress.map(
								(item) =>
									item.Active && (
										<SelectItem
											value={item.AddressLine1}
											key={item.CryptId}
										>
											{item.AddressLine1}, {item.Number} - {item.CityName},{" "}
											{item.State.ShortName}
										</SelectItem>
									),
							)}
						</SelectContent>
					</Select>
				</FormItem>
			)}
		/>
	);
};

export { InputSelectAddress, type InputSelectAddressProps };
