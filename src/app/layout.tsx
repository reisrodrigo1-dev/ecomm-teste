import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Sora, Noto_Serif } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer/footer";
import { MobileFooter } from "@/components/mobile/mobile-footer";
import { ToggleSwitcher } from "@/components/ui/toggle-switcher";
import { ContextWrapper } from "@/context/context-wrapper";
import { GoogleTagManager } from "@next/third-parties/google";
import { Header } from "../components/header/header";
import Head from "next/head";
import { GTMBody, GTMHead } from "@/components/gtm";
import { EventButton } from "@/components/special/event-button";

const openSans = Inter({
	weight: ["300", "400", "500", "600", "700", "800"],
	subsets: ["latin"],
	style: ["italic", "normal"],
	variable: "--font-open-sans",
});

const notoSerif = Noto_Serif({
	weight: ["400", "700"],
	subsets: ["latin"],
	style: ["italic", "normal"],
	variable: "--font-noto-serif",
});

const sora = Sora({
	weight: ["300", "400", "500", "600", "700", "800"],
	subsets: ["latin"],
	style: "normal",
	variable: "--font-sora",
});

const poppins = Poppins({
	weight: ["300", "400", "500", "600", "700", "800"],
	subsets: ["latin"],
	style: "normal",
	variable: "--font-poppins",
});

export const metadata: Metadata = {
	title: {
		default: "MeuCurso - Do seu jeito. No seu tempo.",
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
			lang="pt-BR"
			suppressHydrationWarning
		>
			<Head>
				<GTMHead />
			</Head>
			<body
				className={`${notoSerif.variable} ${openSans.variable} ${sora.variable} ${poppins.variable} font-open-sans antialiased transition-all`}
			>
				<ContextWrapper>
					<div className="col pointer-events-auto relative bg-background transition-colors duration-300">
						<Header />
						<main className="col relative min-h-screen flex-1 items-center">
							{children}
							<EventButton type="mobile" />
							<ToggleSwitcher />
						</main>
						<Footer />
						<MobileFooter />
						<GTMBody />
						<GoogleTagManager gtmId={"GTM-KC3Q8PT"} />
					</div>
				</ContextWrapper>
			</body>
		</html>
	);
}
