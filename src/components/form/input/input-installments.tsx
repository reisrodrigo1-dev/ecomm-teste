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
import { useFetch } from "@/services/client/service-fetch";
import { getAddressId } from "@/services/service-address";
import { getInstallments } from "@/services/service-cart";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useQuery } from "@tanstack/react-query";
import type { Control, Path } from "react-hook-form";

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
	label,
	placeholder,
}: InputInstallmentsProps) => {
	const { orderId } = useCart();
	const { couponName } = useCoupon();

	const { data: addressId } = useQuery({
		queryKey: ["get-address"],
		queryFn: () => getAddressId(),
	});

	const { data, isLoading } = useFetch<InstallmentFetch[]>({
		key: "installments",
		// biome-ignore lint/style/noNonNullAssertion: <explanation>
		fn: () => getInstallments({ orderId: orderId!, coupon: couponName }),
	});

	return (
		<FormField
			control={control}
			name={name}
			disabled={!addressId}
			render={({ field }) => (
				<FormItem className={className}>
					<Select onValueChange={field.onChange}>
						<SelectTrigger disabled={!addressId}>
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
					</Select>
				</FormItem>
			)}
		/>
	);
};

export { InputInstallments, type InputInstallmentsProps };
