"use client";
import { login } from "@/services/service-auth";
import { useCart } from "@/store/cart-store";
import { useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

const useLogin = () => {
	const { update } = useSession();
	const { fetchCart } = useCart();

	return useMutation({
		mutationFn: async (value: Login) => {
			const res = await login(value);
			if (!res?.ok && res?.data) throw new Error(res?.data);
		},

		onSuccess: async () => {
			await update();
			await fetchCart();

			toast.success("Login realizado com sucesso!", {
				duration: 3000,
			});
		},
		onError: (e) => toast.error(e.message),
	});
};

export { useLogin };
