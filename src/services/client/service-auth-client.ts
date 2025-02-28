import { navigateClient } from "@/lib/utils-server";
import { login } from "@/services/service-auth";
import { useMutation } from "@tanstack/react-query";
import type { AuthError } from "next-auth";
import { toast } from "sonner";

const useLogin = () =>
	useMutation({
		mutationFn: async (value: Login) => await login(value),
		onSuccess: () => {
			toast.success("Login realizado com sucesso!", { duration: 3000 });
			navigateClient("/");
		},
		onError: (e) => {
			if (e instanceof Error) {
				const { type, cause } = e as AuthError;

				switch (type) {
					case "CredentialsSignin":
						return toast.error("Credenciais invalidas", { duration: 3000 });
					case "CallbackRouteError":
						break;
					default:
						return toast.error(`${cause?.err?.message} ${type}`, {
							duration: 3000,
						});
				}
			}
		},
	});

export { useLogin };
