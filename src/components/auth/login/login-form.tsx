"use client";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { type LoginSchemaType, loginSchema } from "@/lib/form-validation";
import { useLogin } from "@/services/client/service-auth-client";
import { useCart } from "@/store/cart-store";
import { useModal } from "@/store/modal-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

const LoginForm = () => {
	const form = useForm<LoginSchemaType>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});
	const { mutateAsync: login, isPending } = useLogin();
	const { fetchCartItems } = useCart();
	const { handleLoginModalOpen } = useModal();
	const { refresh } = useRouter();
	const { update } = useSession();

	const handleLogin = async (data: LoginSchemaType) => {
		const { success, data: credentials } = loginSchema.safeParse(data);

		if (success) {
			try {
				await login({
					email: credentials.email,
					password: credentials.password,
				});
				refresh();
				handleLoginModalOpen();
				await fetchCartItems();
			} catch {
			} finally {
				await update();
			}
		}
	};

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(handleLogin)}
				className="col gap-6 "
			>
				<FormField
					control={form.control}
					name="email"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Email</FormLabel>
							<FormControl>
								<Input
									autoComplete="off"
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="password"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Senha</FormLabel>
							<FormControl>
								<PasswordInput {...field} />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				<Button
					variant={"mc"}
					type="submit"
					disabled={isPending}
				>
					Entrar
				</Button>
			</form>
		</Form>
	);
};

export { LoginForm };
