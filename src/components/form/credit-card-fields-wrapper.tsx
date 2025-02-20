import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { InputSelectAddress } from "@/components/form/input/input-select-address";
import { Button } from "@/components/ui/button";
import type { TCheckoutSchema } from "@/lib/checkout-validation";
import {
	formatCardNumber,
	formatDate,
	formatDocument,
} from "@/lib/utils-checkout";
import { AnimatePresence, motion } from "motion/react";
import type { UseFormReturn } from "react-hook-form";

interface CreditCardFieldsWrapperProps {
	form: UseFormReturn<TCheckoutSchema>;
}

const CreditCardFieldsWrapper = ({ form }: CreditCardFieldsWrapperProps) => {
	const isCreditCard = form.watch("paymentMethod");

	const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatCardNumber(e.target.value);
		form.setValue("cardNumber", formatted);
	};

	const handleDateNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatDate(e.target.value);
		form.setValue("expireDate", formatted);
	};

	const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatDocument(e.target.value);
		form.setValue("document", formatted);
	};

	return (
		<AnimatePresence mode="sync">
			{isCreditCard === "credit-card" && (
				<motion.div
					initial={{ opacity: 0, height: 0 }}
					animate={{ opacity: 1, height: "fit-content" }}
					exit={{
						opacity: 0,
						height: 0,
						transition: { duration: 0.7, ease: "anticipate" },
					}}
					transition={{ duration: 0.7, type: "spring" }}
					key="credit-card"
					className="overflow-hidden"
				>
					<div className="col gap-2 gap-y-3 p-1 py-4 md:grid-cols-5 lg:grid ">
						<InputFormCustom<TCheckoutSchema>
							name={"cardNumber"}
							control={form.control}
							placeholder="Número do cartão"
							maxLength={19}
							className="col-span-2 md:col-span-3"
							onChange={handleCardNumberChange}
						/>
						<InputFormCustom<TCheckoutSchema>
							name="expireDate"
							control={form.control}
							placeholder="Expira em"
							maxLength={5}
							onChange={handleDateNumberChange}
							className="col-span-1"
						/>
						<InputFormCustom<TCheckoutSchema>
							name={"cvc"}
							control={form.control}
							placeholder="CVV"
							maxLength={4}
						/>
						<InputFormCustom<TCheckoutSchema>
							name={"name"}
							control={form.control}
							placeholder="Nome no cartão"
							className="col-span-3"
						/>
						<InputFormCustom<TCheckoutSchema>
							name={"document"}
							control={form.control}
							placeholder="CPF"
							onChange={handleDocumentChange}
							maxLength={14}
							className="col-span-2"
						/>
						<InputFormCustom<TCheckoutSchema>
							name={"installment"}
							control={form.control}
							placeholder="Parcelas"
						/>

						<InputSelectAddress
							name="address"
							control={form.control}
						/>
						<Button
							type="button"
							className="bg-accent-primary"
						>
							Adicionar endereço
						</Button>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export { CreditCardFieldsWrapper, type CreditCardFieldsWrapperProps };
