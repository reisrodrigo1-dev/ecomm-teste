"use client";
import { LoginModal } from "@/components/auth/login/login-modal";
import { CartSheet } from "@/components/cart/cart-sheet";
import { ProductTree } from "@/components/product/tree/product-tree";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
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
			<SessionProvider>
				<ModalContext>
					<QueryClientProvider client={queryClient}>
						<NextTopLoader color="#D24159" />
						{children}
						<ProductTree />
						<Toaster richColors />
					</QueryClientProvider>
				</ModalContext>
			</SessionProvider>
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
