"use client";
import { TypeSelector } from "@/components/checkout/checkout-type-selector";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { InputInstallments } from "@/components/form/input/input-installments";
import { InputSelectAddress } from "@/components/form/input/input-select-address";
import { Button } from "@/components/ui/button";
import { useAddressId } from "@/hooks/handle-get-address";
import type { TCheckoutSchema } from "@/lib/checkout-validation";
import { formatCardNumber, formatDate, formatDocument } from "@/lib/formatters";
import { useModal } from "@/store/modal-store";
import { AnimatePresence, motion } from "motion/react";
import type { UseFormReturn } from "react-hook-form";

interface CreditCardFieldsWrapperProps {
	form: UseFormReturn<TCheckoutSchema>;
}

const CreditCardFieldsWrapper = ({ form }: CreditCardFieldsWrapperProps) => {
	const { handleAddressModalOpen } = useModal();
	const { data: addressId, isLoading } = useAddressId();

	const isCreditCard = form.watch("paymentMethod");

	const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatCardNumber(e.target.value);
		form.setValue("Number", formatted);
	};

	const handleDateNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatDate(e.target.value);
		form.setValue("expireDate", formatted);
	};

	const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatDocument(e.target.value);
		form.setValue("CPF", formatted);
	};

	return (
		<AnimatePresence mode="sync">
			{isCreditCard === "card" && (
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
					<div className="items-center gap-2 gap-y-3 p-1 py-4 md:grid-cols-5 lg:grid">
						{false && (
							<TypeSelector<TCheckoutSchema>
								register={form.register}
								value="recurrent"
								defaultChecked
								label="Recorrente"
								name="cardType"
								className="col-span-3 w-full"
							/>
						)}
						<TypeSelector<TCheckoutSchema>
							register={form.register}
							value="credit"
							label="Crédito"
							name="cardType"
							className="col-span-5 w-full"
						/>

						<InputFormCustom<TCheckoutSchema>
							name={"Number"}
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
							name={"CVV"}
							control={form.control}
							placeholder="CVV"
							maxLength={4}
						/>
						<InputFormCustom<TCheckoutSchema>
							name={"HolderName"}
							control={form.control}
							placeholder="Nome no cartão"
							className="col-span-3"
						/>
						<InputFormCustom<TCheckoutSchema>
							name={"CPF"}
							control={form.control}
							placeholder="CPF"
							onChange={handleDocumentChange}
							maxLength={14}
							className="col-span-2"
						/>

						<h3 className="col-span-full mt-5 font-poppins font-semibold uppercase">
							Selecione um endereço
						</h3>
						<InputSelectAddress
							name="AddressId"
							control={form.control}
							className="col-span-3 w-full"
						/>
						<Button
							type="button"
							onClick={handleAddressModalOpen}
							className="col-span-2 bg-accent-primary"
						>
							Adicionar outro endereço
						</Button>
						{!addressId && !isLoading && (
							<p className="col-span-full font-light text-red-800 text-xs">
								Para selecionar o número de parcelas e concluir sua compra,
								informe o endereço de cobrança do seu cartão de crédito.
							</p>
						)}

						<h3 className="col-span-full mt-5 font-poppins font-semibold uppercase">
							Selecione o número de parcelas
						</h3>
						<InputInstallments
							name={"qtyInstallment"}
							control={form.control}
							placeholder="Parcelas"
							className="col-span-5"
						/>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export { CreditCardFieldsWrapper, type CreditCardFieldsWrapperProps };
