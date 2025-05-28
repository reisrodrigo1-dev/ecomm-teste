import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer/footer";
import { MobileFooter } from "@/components/mobile/mobile-footer";
import { ToggleSwitcher } from "@/components/ui/toggle-switcher";
import { ContextWrapper } from "@/context/context-wrapper";
import { GoogleTagManager } from "@next/third-parties/google";
import { Header } from "../components/header/header";
import Navbar from "@/components/header/header-test";

const openSans = Inter({
	weight: ["300", "400", "500", "600", "700", "800"],
	subsets: ["latin"],
	style: ["italic", "normal"],
	variable: "--font-open-sans",
});

const sora = Sora({
	weight: ["300", "400", "500", "600", "700", "800"],
	subsets: ["latin"],
	style: "normal",
	variable: "--font-sora",
});

export const metadata: Metadata = {
	title: {
		default: "MeuCurso - Do seu jeito.  No seu tempo.",
		template: "%s | MeuCurso",
	},
	description:
		"Cursos para o Exame da OAB, Carreiras Jurídicas, Carreiras Públicas, Pós Graduação Jurídica certificada pelo MEC, Cursos de Extensão Profissional. Cursos Online e Presenciais em São Paulo",
	metadataBase: new URL("https://meucurso.com.br"),
	applicationName: "MeuCurso",
	openGraph: {
		siteName: "MeuCurso",
		type: "website",
		url: "https://meucurso.com.br",
		description:
			"Cursos para o Exame da OAB, Carreiras Jurídicas, Carreiras Públicas, Pós Graduação Jurídica certificada pelo MEC, Cursos de Extensão Profissional. Cursos Online e Presenciais em São Paulo",
		title: "MeuCurso - Do seu jeito.  No seu tempo.",
		images: [
			{
				url: "/metadata/preview_ecommerce.png",
			},
		],
	},
	alternates: {
		canonical: "./",
	},
	robots: {
		index: true,
		follow: true,
		nocache: false,
		googleBot: {
			index: true,
			follow: true,
			noimageindex: false,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1.0,
	maximumScale: 1,
	minimumScale: 1,
	interactiveWidget: "resizes-content",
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
			<GoogleTagManager gtmId="GTM-KC3Q8PT" />
			<body
				className={`${openSans.variable} ${sora.variable} font-open-sans antialiased transition-all`}
			>
				<ContextWrapper>
					<div className="col pointer-events-auto relative min-h-screen bg-background transition-colors duration-300">
						<Header />

						<main className="col relative flex-1 items-center ">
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
