import { ThemeProvider } from "next-themes";
import Script from "next/script";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { ModalContext } from "./modal-context";

const ContextWrapper = ({ children }: { children: ReactNode }) => {
	return (
		<ThemeProvider
			attribute={"class"}
			defaultTheme="light"
			enableSystem
		>
			<ModalContext>
				{children}
				<Toaster richColors />
			</ModalContext>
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
