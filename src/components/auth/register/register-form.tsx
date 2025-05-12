"use client";
import { RegisterSteps } from "@/components/auth/register/register-steps";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Captcha } from "@/components/special/captcha";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { type RegisterSchemaType, registerSchema } from "@/lib/form-validation";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface RegisterFormProps {}

const RegisterForm = (props: RegisterFormProps) => {
	const [step, setStep] = useState<1 | 2>(1);
	const form = useForm<RegisterSchemaType>({
		resolver: zodResolver(registerSchema),
	});

	const handleStep = (type: "next" | "prev") => {
		switch (true) {
			case step === 1 && type === "next":
				return setStep(2);
			case step === 2 && type === "prev":
				return setStep(1);
			default:
				return;
		}
	};

	return (
		<Form {...form}>
			<form
				action=""
				className="col w-full"
			>
				<div className="py-5">
					<RegisterSteps stepActive={step} />
				</div>
				{step === 1 && (
					<div className="col w-full gap-4">
						<InputFormCustom<RegisterSchemaType>
							name={"name"}
							control={form.control}
							placeholder="Seu nome"
							className="col-span-2 md:col-span-3"
						/>
						<InputFormCustom<RegisterSchemaType>
							name={"document"}
							control={form.control}
							placeholder="CPF"
							inputMode="numeric"
							className="col-span-2 md:col-span-3"
						/>
						<InputFormCustom<RegisterSchemaType>
							name={"phone"}
							control={form.control}
							placeholder="Telefone para contato"
							inputMode="tel"
							className="col-span-2 md:col-span-3"
						/>
						<InputFormCustom<RegisterSchemaType>
							name={"dateOfBirth"}
							control={form.control}
							placeholder="Data de nascimento"
							className="col-span-2 md:col-span-3"
						/>
						<Button
							onClick={() => handleStep("next")}
							variant={"mc"}
							className="mt-5 self-end"
						>
							Proximo
						</Button>
					</div>
				)}
				{step === 2 && (
					<div className="col w-full gap-4">
						<InputFormCustom<RegisterSchemaType>
							name={"email"}
							control={form.control}
							placeholder="Email"
							inputMode="email"
							className="col-span-2 md:col-span-3"
						/>
						<InputFormCustom<RegisterSchemaType>
							name={"password"}
							control={form.control}
							placeholder="Senha"
							className="col-span-2 md:col-span-3"
						/>
						<InputFormCustom<RegisterSchemaType>
							name={"confirmPassword"}
							control={form.control}
							placeholder="Confirme a senha"
							className="col-span-2 md:col-span-3"
						/>
						<Captcha />
						<Button
							onClick={() => handleStep("prev")}
							variant={"mc"}
							className="mt-15 w-max"
						>
							Voltar
						</Button>
					</div>
				)}
			</form>
		</Form>
	);
};

export { RegisterForm, type RegisterFormProps };
