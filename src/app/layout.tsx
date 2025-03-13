import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer/footer";
import { MobileFooter } from "@/components/mobile/mobile-footer";
import { ToggleSwitcher } from "@/components/ui/toggle-switcher";
import { ContextWrapper } from "@/context/context-wrapper";
import { Header } from "../components/header/header";

const openSans = Inter({
	weight: ["300", "400", "500", "600", "700", "800"],
	subsets: ["latin"],
	style: ["italic", "normal"],
});

export const metadata: Metadata = {
	title: { default: "MeuCurso", template: "%s | MeuCurso" },
	description:
		"Cursos para o Exame da OAB, Carreiras Jurídicas, Carreiras Públicas, Pós Graduação Jurídica certificada pelo MEC, Cursos de Extensão Profissional. Cursos Online e Presenciais em São Paulo",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
		>
			<body className={`${openSans.className} antialiased transition-all`}>
				<ContextWrapper>
					<div className="col pointer-events-auto relative min-h-screen bg-background transition-colors duration-300">
						<Header />
						<main className="col relative mb-10 flex-1 items-center">
							{children}
							<ToggleSwitcher />
						</main>
						<Footer />
						<MobileFooter />
					</div>
				</ContextWrapper>
			</body>
		</html>
	);
}
