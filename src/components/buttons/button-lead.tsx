"use client";

import { type FrontendType, colorMap } from "@/constants/products-data";
import { env } from "@/env";
import { cn } from "@/lib/utils";
import { captureLeadService } from "@/services/service-lead";
import { getSession, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

interface ButtonLeadProps {
	captureLead: boolean;
	item: Pick<
		Product,
		"ApiEcommerceFrontEndTypes" | "DescriptionFileUrl" | "SKU"
	>;
}

const ButtonLead = ({ captureLead, item }: ButtonLeadProps) => {
	const buttonColor = colorMap[item.ApiEcommerceFrontEndTypes];
	const route = useRouter();

	const handleLead = async () => {
		if (captureLead) {
			await captureLeadService({ SKU: item.SKU });
		}

		if (item.DescriptionFileUrl)
			return window.open(
				item.DescriptionFileUrl,
				"_blank",
				"noopener,noreferrer",
			);
	};

	return (
		<Button
			onClick={handleLead}
			className={cn(
				"w-max hover:opacity-90",
				`${buttonColor} hover:${buttonColor}`,
			)}
		>
			Baixe aqui o descritivo!
		</Button>
	);
};

export { ButtonLead, type ButtonLeadProps };
