"use client";
import { AddressModal } from "@/components/address/address-modal";
import { LoginModal } from "@/components/auth/login/login-modal";
import { RegisterModal } from "@/components/auth/register/register-modal";
import { ProductTree } from "@/components/product/tree/product-tree";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import Script from "next/script";
import NextTopLoader from "nextjs-toploader";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

const ContextWrapper = ({ children }: { children: ReactNode }) => {
	const queryClient = new QueryClient();

	return (
		<ThemeProvider
			attribute={"class"}
			defaultTheme="light"
			enableSystem
		>
			<SessionProvider>
				<QueryClientProvider client={queryClient}>
					<NextTopLoader
						showSpinner={false}
						color="#D24159"
					/>
					{children}
					<ProductTree />
					<LoginModal />
					<AddressModal />
					<RegisterModal />
					<Toaster richColors />
				</QueryClientProvider>
			</SessionProvider>
			<Script
				type="text/javascript"
				id="ra-embed-verified-seal"
				src="https://s3.amazonaws.com/raichu-beta/ra-verified/bundle.js"
				data-id="VGhWTUJYRUgycmRRUFFKVjptZXUtY3Vyc28="
				data-target="ra-verified-seal"
				data-model="2"
			/>
			<Script
				type="text/javascript"
				src="/rd-station.js"
			/>
		</ThemeProvider>
	);
};

export { ContextWrapper };
