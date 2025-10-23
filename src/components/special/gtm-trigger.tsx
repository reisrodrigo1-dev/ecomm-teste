"use client";
import { useEffect } from "react";

interface GtmEvent {
	event: string;
	[key: string]: unknown;
}

interface GtmTriggerProps {
	event: GtmEvent;
	clearEcommerce?: boolean;
}

const GtmTrigger = ({ event, clearEcommerce = false }: GtmTriggerProps) => {
	useEffect(() => {
		if (typeof window !== "undefined") {
			window.dataLayer = window.dataLayer || [];

			// Limpa dados de ecommerce anteriores se necessário
			if (clearEcommerce) window.dataLayer.push({ ecommerce: null });

			// Envia o evento
			window.dataLayer.push(event);
		}
	}, [event, clearEcommerce]);

	return null;
};

export { GtmTrigger };
