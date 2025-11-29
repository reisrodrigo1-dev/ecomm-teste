/** biome-ignore-all lint/style/noNonNullAssertion: <explanation> */
"use client";
import { Spinner } from "@/components/special/spinner";
import { FormField, FormItem } from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import type { TCheckoutSchema } from "@/lib/checkout-validation";
import { priceBr } from "@/lib/utils";
import { getAddressId } from "@/services/service-address";
import { getInstallments } from "@/services/service-cart";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useQuery } from "@tanstack/react-query";
import type { Control, Path } from "react-hook-form";
import { toast } from "sonner";

interface InputInstallmentsProps {
	control: Control<TCheckoutSchema>;
	name: Path<TCheckoutSchema>;
	label?: string;
	placeholder?: string;
	className?: string;
}

const InputInstallments = ({
	control,
	name,
	className,
}: InputInstallmentsProps) => {
	const { orderId } = useCart();
	const { couponName } = useCoupon();

	const { data: addressId } = useQuery({
		queryKey: ["get-address"],
		queryFn: () => getAddressId(),
	});

	const { data, isLoading, isError, error } = useQuery<InstallmentFetch[]>({
		queryKey: ["installments"],
		queryFn: async () => {
			const { data, message, ok } = await getInstallments({
				orderId: orderId!,
				coupon: couponName,
			});

			if (!ok) {
				toast.error(message);
				throw new Error(message!);
			}

			return data;
		},
	});

	return (
		<FormField
			control={control}
			name={name}
			disabled={!addressId}
			render={({ field }) => (
				<FormItem className={className}>
					<Select onValueChange={field.onChange}>
						<SelectTrigger disabled={!addressId || isError}>
							<SelectValue placeholder={"Selecione o numero de parcelas."} />
						</SelectTrigger>
						<SelectContent>
							{isLoading && <Spinner />}
							{data?.map((item) => (
								<SelectItem
									value={item.Number.toString()}
									key={item.Number}
								>
									{item.Number} x de {priceBr(item.Total)}
								</SelectItem>
							))}
						</SelectContent>
						{isError && <p className="text-red-700 text-xl">{error.message}</p>}
					</Select>
				</FormItem>
			)}
		/>
	);
};

export { InputInstallments, type InputInstallmentsProps };
