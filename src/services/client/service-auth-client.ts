import { navigateClient } from "@/lib/utils-server";
import { login } from "@/services/service-auth";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const useLogin = () =>
	useMutation({
		mutationFn: async (value: Login) => await login(value),
		onSuccess: () => {
			toast.success("Login realizado com sucesso!", { duration: 3000 });
			navigateClient("/");
		},
		onError: () => {
			toast.error("Credenciais invalidas", { duration: 3000 });
		},
	});

export { useLogin };
