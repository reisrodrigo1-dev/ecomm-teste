import { ThemeProvider } from "next-themes";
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
		</ThemeProvider>
	);
};

export { ContextWrapper };
