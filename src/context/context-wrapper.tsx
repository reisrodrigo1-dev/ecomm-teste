"use client";
import { CartSheet } from "@/components/cart/cart-sheet";
import { LoginModal } from "@/components/login/login-modal";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import NextTopLoader from "nextjs-toploader";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { ModalContext } from "./modal-context";

const ContextWrapper = ({ children }: { children: ReactNode }) => {
	const queryClient = new QueryClient();

	return (
		<ThemeProvider
			attribute={"class"}
			defaultTheme="light"
			enableSystem
		>
			<QueryClientProvider client={queryClient}>
				<ModalContext>
					<NextTopLoader color="#D24159" />
					{children}
					<Toaster richColors />
					<CartSheet />
					<LoginModal />
				</ModalContext>
			</QueryClientProvider>
			{/* <Script
				type="text/javascript"
				id="ra-embed-verified-seal"
				src="https://s3.amazonaws.com/raichu-beta/ra-verified/bundle.js"
				data-id="VGhWTUJYRUgycmRRUFFKVjptZXUtY3Vyc28="
				data-target="ra-verified-seal"
				data-model="2"
			/> */}
		</ThemeProvider>
	);
};

export { ContextWrapper };
