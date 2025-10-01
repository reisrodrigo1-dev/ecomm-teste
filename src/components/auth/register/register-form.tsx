"use client";
import { RegisterSteps } from "@/components/auth/register/register-steps";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Captcha } from "@/components/special/captcha";
import { Spinner } from "@/components/special/spinner";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { PasswordInput } from "@/components/ui/password-input";
import { RegisterError } from "@/errors/register-error";
import { type RegisterSchemaType, registerSchema } from "@/lib/form-validation";
import {
	formatDateOfBirth,
	formatDocument,
	formatPhone,
} from "@/lib/formatters";
import { signUp } from "@/services/service-register";

import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRef, useState } from "react";
import type ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface RegisterFormProps {}

const RegisterForm = (props: RegisterFormProps) => {
	const [step, setStep] = useState<1 | 2>(1);
	const [isVerified, setIsVerified] = useState({
		ok: false,
		token: "",
	});
	const recaptchaRef = useRef<ReCAPTCHA>(null);

	const form = useForm<RegisterSchemaType>({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			RePassword: "",
			DateOfBirth: "",
			CPF: "",
			Email: "",
			FullName: "",
			Password: "",
			MainPhone: "",
		},
	});

	const handleStep = async (type: "next" | "prev") => {
		switch (true) {
			case step === 1 && type === "next": {
				const res = await form.trigger([
					"FullName",
					"CPF",
					"DateOfBirth",
					"MainPhone",
				]);

				if (!res) return;

				return setStep(2);
			}
			case step === 2 && type === "prev":
				return setStep(1);
			default:
				return;
		}
	};

	const formatRequest = (data: RegisterSchemaType): RegisterSchemaType => {
		const { DateOfBirth, MainPhone, CPF } = data;

		return {
			...data,
			MainPhone: MainPhone.replace(/\D/g, ""),
			CPF: CPF.replace(/\D/g, ""),
			DateOfBirth: DateOfBirth.replace(/[/]/g, "-"),
		};
	};

	const registerAccount = async (data: RegisterSchemaType) => {
		try {
			const result = await signUp({
				...formatRequest(data),
				Token: isVerified.token,
			});

			if (!result.success) {
				recaptchaRef.current?.reset();

				if (result.error?.includes("Invalid CPF")) {
					return toast.error(new RegisterError("INVALID_CPF").message);
				}

				if (result.error?.includes("This user is already")) {
					return toast.error(new RegisterError("SAME_USER").message);
				}

				return toast.error("Erro ao criar conta. Tente novamente.");
			}

			toast.success("Conta criada com sucesso!");

			await signIn("credentials", {
				email: data.Email,
				password: data.Password,
				redirect: true,
				redirectTo: "https://meucurso.com.br",
			});
		} catch (e) {
			recaptchaRef.current?.reset();
			toast.error("Erro inesperado. Tente novamente.");
		}
	};

	const handleDateOfBirthNumberChange = (
		e: React.ChangeEvent<HTMLInputElement>,
	) => {
		const formatted = formatDateOfBirth(e.target.value);
		form.setValue("DateOfBirth", formatted);
	};

	const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatDocument(e.target.value);
		form.setValue("CPF", formatted);
	};

	const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatPhone(e.target.value);
		form.setValue("MainPhone", formatted);
	};

	async function handleCaptchaSubmission(token: string | null) {
		try {
			if (token) {
				setIsVerified({ ok: true, token });
			}
		} catch (e) {
			setIsVerified({ ok: false, token: "" });
		}
	}

	const handleChangeCaptcha = (token: string | null) => {
		handleCaptchaSubmission(token);
	};

	function handleExpired() {
		setIsVerified({ ok: false, token: "" });
	}

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(registerAccount)}
				className="col w-full"
			>
				<div className="py-5">
					<RegisterSteps stepActive={step} />
				</div>
				{step === 1 && (
					<div className="col w-full gap-4">
						<InputFormCustom<RegisterSchemaType>
							name={"FullName"}
							control={form.control}
							placeholder="Seu nome"
							className="col-span-2 md:col-span-3"
						/>
						<InputFormCustom<RegisterSchemaType>
							name={"CPF"}
							control={form.control}
							placeholder="CPF"
							onChange={handleDocumentChange}
							maxLength={14}
							inputMode="numeric"
							className="col-span-2 md:col-span-3"
						/>
						<InputFormCustom<RegisterSchemaType>
							name={"MainPhone"}
							control={form.control}
							placeholder="Telefone para contato"
							inputMode="tel"
							onChange={handlePhoneChange}
							className="col-span-2 md:col-span-3"
						/>
						<InputFormCustom<RegisterSchemaType>
							name={"DateOfBirth"}
							control={form.control}
							onChange={handleDateOfBirthNumberChange}
							placeholder="Data de nascimento"
							max={10}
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
							name={"Email"}
							control={form.control}
							placeholder="Email"
							inputMode="email"
							className="col-span-2 md:col-span-3"
						/>
						<FormField
							control={form.control}
							name="Password"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Senha</FormLabel>
									<FormControl>
										<PasswordInput {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>{" "}
						<FormField
							control={form.control}
							name="RePassword"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Confirmar a senha</FormLabel>
									<FormControl>
										<PasswordInput {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Captcha
							handleExpired={handleExpired}
							ref={recaptchaRef}
							onChange={handleChangeCaptcha}
						/>
						<div className="flex justify-between">
							<Button
								onClick={() => handleStep("prev")}
								variant={"outline"}
								className="mt-15 w-max"
							>
								Voltar
							</Button>
							<Button
								type="submit"
								variant={"mc"}
								className="mt-15 w-max"
								disabled={form.formState.isSubmitting || !isVerified}
							>
								{form.formState.isSubmitting ? <Spinner /> : "Criar conta"}
							</Button>
						</div>
					</div>
				)}
			</form>
		</Form>
	);
};

export { RegisterForm, type RegisterFormProps };
