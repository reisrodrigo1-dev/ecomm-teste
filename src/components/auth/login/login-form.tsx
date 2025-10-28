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
import { toast } from "sonner";

const LoginForm = ({
	onLoginStart,
	onLoginEnd,
}: {
	onLoginStart?: () => void;
	onLoginEnd?: () => void;
}) => {
	const form = useForm<LoginSchemaType>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});
	const { mutateAsync: login, isPending } = useLogin();
	const { fetchCart } = useCart();
	const { handleLoginModalOpen } = useModal();
	const { refresh } = useRouter();
	const { update } = useSession();

	const handleLogin = async (data: LoginSchemaType) => {
		const { success, data: credentials } = loginSchema.safeParse(data);

		if (success) {
			try {
				onLoginStart?.();
				await login({
					email: credentials.email,
					password: credentials.password,
				});
				await update();
				await fetchCart();
				refresh();
				handleLoginModalOpen();
			} catch (error) {
				if (error instanceof Error) toast.error(error.message);
				console.error("Login error:", error);
			} finally {
				onLoginEnd?.();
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
