"use client";
import { InputFormCustom } from "@/components/input/input-form-custom";
import { InputSelectAddress } from "@/components/input/input-select-address";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
	type TCheckoutSchema,
	checkoutSchema,
} from "@/lib/checkout-validation";
import { formatCardNumber } from "@/lib/utils-checkout";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useForm } from "react-hook-form";

export default function CheckoutPage() {
	const form = useForm<TCheckoutSchema>({
		resolver: zodResolver(checkoutSchema),
		defaultValues: {
			cardNumber: "",
			cvc: "",
			document: "",
			expireDate: "",
			installment: "",
			name: "",
			paymentMethod: "credit-card",
		},
	});

	const isCreditCard = form.watch("paymentMethod");

	const finalizeCheckout = (data: TCheckoutSchema) => {
		switch (data.paymentMethod) {
			case "credit-card":
				console.log("teste");
				break;
			case "pix":
				console.log("teste2");
				break;
		}
	};

	const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatCardNumber(e.target.value);
		form.setValue("cardNumber", formatted);
	};

	return (
		<div>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(finalizeCheckout)}
					id="checkout-form"
					className="col gap-5"
				>
					<div className="col w-max">
						<label className="peer flex w-max cursor-pointer items-center gap-5 rounded-lg border p-3 transition-colors duration-200 hover:bg-accent-primary/5 has-checked:border-accent-primary/20 has-checked:bg-accent-primary/10">
							<input
								defaultChecked
								type="radio"
								value={"credit-card"}
								className="peer/pix sr-only"
								{...form.register("paymentMethod")}
							/>
							<div className="size-3 rounded-full outline-hidden ring ring-neutral-400/40 ring-offset-2 ring-offset-background peer-checked/pix:bg-accent-primary" />
							Cartão
							<CreditCard size={24} />
						</label>

						<AnimatePresence>
							{isCreditCard === "credit-card" && (
								<motion.div
									initial={{ opacity: 0, height: 0 }}
									animate={{ opacity: 1, height: "auto" }}
									exit={{ opacity: 0, height: 0, marginBottom: -50 }}
									key="credit-card"
									className="grid grid-cols-4 gap-4 overflow-y-hidden p-1 py-4"
								>
									<InputFormCustom<TCheckoutSchema>
										name={"cardNumber"}
										control={form.control}
										placeholder="Número do cartão"
										className="col-span-2"
										maxLength={19}
										onChange={handleCardNumberChange}
									/>
									<InputFormCustom<TCheckoutSchema>
										name="expireDate"
										control={form.control}
										placeholder="Expira em"
									/>
									<InputFormCustom<TCheckoutSchema>
										name={"cvc"}
										control={form.control}
										placeholder="CVV"
									/>
									<InputFormCustom<TCheckoutSchema>
										name={"name"}
										control={form.control}
										placeholder="Nome no cartão"
										className="col-span-2"
									/>
									<InputFormCustom<TCheckoutSchema>
										name={"document"}
										control={form.control}
										placeholder="CPF"
										className="col-span-2"
									/>
									<InputFormCustom<TCheckoutSchema>
										name={"installment"}
										control={form.control}
										placeholder="Parcelas"
										className="col-span-4"
									/>

									<InputSelectAddress
										name="address"
										control={form.control}
										className="col-span-3"
									/>
									<Button
										type="button"
										className="bg-accent-primary"
									>
										Adicionar endereço
									</Button>
								</motion.div>
							)}
						</AnimatePresence>
					</div>
					<label className="peer flex w-max cursor-pointer items-center gap-5 rounded-lg border p-3 transition-colors duration-200 hover:bg-accent-primary/5 has-checked:border-accent-primary/20 has-checked:bg-accent-primary/10">
						<input
							{...form.register("paymentMethod")}
							value={"pix"}
							type="radio"
							className="peer/pix sr-only"
						/>
						<div className="size-3 rounded-full outline-hidden ring ring-neutral-400/40 ring-offset-2 ring-offset-background peer-checked/pix:bg-accent-primary" />
						Pagamento via PIX
						<Image
							alt="pix icon"
							width={24}
							height={24}
							src={"/icons/pix.svg"}
						/>
					</label>
				</form>
			</Form>
		</div>
	);
}
