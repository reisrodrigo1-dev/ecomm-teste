"use client";
import { Spinner } from "@/components/special/spinner";
import { FormField, FormItem } from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "@/components/ui/select";
import type { TCheckoutSchema } from "@/lib/checkout-validation";
import { getAddress } from "@/services/service-address";
import { SelectValue } from "@radix-ui/react-select";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { type Control, FieldValues, type Path } from "react-hook-form";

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
	const {
		data: addresses,
		isError,
		isPending,
	} = useQuery<Address[]>({
		queryKey: ["get-student-address"],
		queryFn: getAddress,
	});

	if (isError) return;

	return (
		<FormField
			control={control}
			name={name}
			render={({ field }) => (
				<FormItem className={className}>
					<Select
						onValueChange={field.onChange}
						defaultValue={field.value}
						disabled={isPending || addresses?.length <= 0}
					>
						<SelectTrigger>
							{isPending && <Spinner />}
							{!isPending && (
								<SelectValue
									placeholder={
										addresses
											? "Selecione um endereço ativo."
											: "Adicione um endereço."
									}
								/>
							)}
						</SelectTrigger>
						<SelectContent>
							{addresses?.map(
								(item) =>
									item.Active && (
										<SelectItem
											value={item.StudentAddressId.toString()}
											key={item.StudentAddressId.toString()}
										>
											<p className="max-w-[160px] truncate text-ellipsis md:w-max">
												{item.AddressLine1}, {item.Number} - {item.CityName},{" "}
												{item.State.ShortName}
											</p>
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
