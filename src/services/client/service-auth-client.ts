import { login } from "@/services/service-auth";
import { useMutation } from "@tanstack/react-query";
import type { AuthError } from "next-auth";
import { toast } from "sonner";

const useLogin = () =>
	useMutation({
		mutationFn: async (value: Login) => await login(value),
		onSuccess: () =>
			toast.success("Login realizado com sucesso!", {
				duration: 3000,
			}),
		onError: (e) => {
			if (e instanceof Error) {
				const { name } = e as AuthError;
				switch (name) {
					case "CredentialsSignin":
						return toast.error("Credenciais invalidas", { duration: 3000 });
					case "CallbackRouteError":
						return toast.error("Credenciais invalidas", { duration: 3000 });
					default:
						return toast.error("Ocorreu um erro ao fazer login", {
							duration: 3000,
						});
				}
			}
		},
	});

export { useLogin };
