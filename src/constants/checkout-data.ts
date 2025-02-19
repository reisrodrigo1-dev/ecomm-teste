import type { TCheckoutSchema } from "@/lib/checkout-validation";
import type { HTMLInputTypeAttribute } from "react";
import type { Control, Path } from "react-hook-form";

interface CheckoutFormData {
	id: number;
	name: Path<TCheckoutSchema>;
	label: string;
	type: HTMLInputTypeAttribute;
	control: Control<TCheckoutSchema>;
}
// const checkoutFormData: CheckoutFormData = [{ id: 1, control:  }];
