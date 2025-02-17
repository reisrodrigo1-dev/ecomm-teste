"use client";

import { cn } from "@/lib/utils";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as React from "react";
import { useEffect, useRef, useState } from "react";

const Tabs = TabsPrimitive.Root;

// ------------------
// Componente TabsList
// ------------------
const TabsList = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.List>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => {
	// Estado para posição/dimensão do indicador
	const [indicatorStyle, setIndicatorStyle] = useState({
		left: 151,
		top: 4,
		width: 116,
		height: 44,
	});
	// Estado para cor do indicador
	const [indicatorBgColor, setIndicatorBgColor] = useState("bg-background");

	const tabsListRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const updateIndicator = () => {
			if (tabsListRef.current) {
				// Localiza a aba ativa
				const activeTab = tabsListRef.current.querySelector<HTMLElement>(
					'[data-state="active"]',
				);

				if (activeTab) {
					// Recupera bounding do elemento ativo e do container
					const activeRect = activeTab.getBoundingClientRect();
					const tabsRect = tabsListRef.current.getBoundingClientRect();

					// Atualiza posição e tamanho do indicador

					setIndicatorStyle({
						left: activeRect.left - tabsRect.left,
						top: 4,
						width: activeRect.width,
						height: 44,
					});

					// Pega a classe de cor (data-color) do trigger ativo
					const colorClass =
						activeTab.getAttribute("data-color") ??
						"bg-background-accent-primary";
					setIndicatorBgColor(colorClass);
				}
			}
		};

		// Chama ao montar
		updateIndicator();

		// Ajusta ao redimensionar
		window.addEventListener("resize", updateIndicator);

		// Observa mudanças de atributos e no DOM
		const observer = new MutationObserver(updateIndicator);
		if (tabsListRef.current) {
			observer.observe(tabsListRef.current, {
				attributes: true,
				childList: true,
				subtree: true,
			});
		}

		return () => {
			window.removeEventListener("resize", updateIndicator);
			observer.disconnect();
		};
	}, []);

	useEffect(() => {
		console.log(indicatorStyle);
	}, [indicatorStyle]);

	return (
		<div
			className="relative"
			ref={tabsListRef}
		>
			{/* Lista de Tabs */}
			<TabsPrimitive.List
				ref={ref}
				className={cn(
					"relative inline-flex items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
					className,
				)}
				{...props}
			/>
			{/* Indicador animado (barra ou 'fundo' que desliza) */}
			<div
				className={cn(
					"absolute rounded-full shadow-2xs transition-all duration-300 ease-in-out",
					indicatorBgColor,
				)}
				style={indicatorStyle}
			/>
		</div>
	);
});
TabsList.displayName = TabsPrimitive.List.displayName;

// ------------------
// Componente TabsTrigger
// ------------------
const TabsTrigger = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.Trigger>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
	<TabsPrimitive.Trigger
		ref={ref}
		className={cn(
			"inline-flex items-center justify-center whitespace-nowrap rounded-xs px-3 py-1.5 font-medium text-sm ring-offset-background transition-all " +
				"focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 " +
				"z-10 font-semibold disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-white",
			className,
		)}
		{...props}
	/>
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

// ------------------
// Componente TabsContent
// ------------------
const TabsContent = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.Content>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
	<TabsPrimitive.Content
		ref={ref}
		className={cn(
			"mt-2 ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
			className,
		)}
		{...props}
	/>
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

// Exportando tudo
export { Tabs, TabsContent, TabsList, TabsTrigger };
