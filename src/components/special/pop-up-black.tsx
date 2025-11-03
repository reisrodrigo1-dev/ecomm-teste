"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTitle,
} from "@/components/ui/dialog";
import { eventStore } from "@/store/event-popup-store";
import Image from "next/image";
import Link from "next/link";

interface PopUpBlackProps {}

const PopUpBlack = (props: PopUpBlackProps) => {
	const { isOpen, toggleOpen } = eventStore();
	const date = new Date();

	const week = () => {
		switch (true) {
			case date.getDay() < 7:
				return 1;
			case date.getDay() < 14:
				return 2;
			case date.getDay() < 21:
				return 3;
			case date.getDay() < 30:
				return 4;
			default:
				return 4;
		}
	};

	const weeks = {
		1: {
			image: "/DIAMANTE.svg",
			title: "Semana Diamante",
			text: "Promoção p carai",
			bg: "bg-sky-600",
			shadow: "shadow-[0px_0px_58px_-15px_rgba(0,_132,_209,_0.85)]",
		},
		2: {
			bg: "bg-amber-600",
			image: "/OURO.svg",
			title: "Semana Ouro",
			text: "Promoção",
			shadow: "shadow-[0px_0px_58px_-5px_rgba(225,_113,_0,_0.85)]",
		},
		3: {
			image: "/PRATA.svg",
			title: "Semana Prata",
			text: "Promoção mais ou menos",
			bg: "bg-neutral-400",
			shadow: "shadow-[0px_0px_58px_-5px_rgba(161,_161,_161,_0.85)]",
		},
		4: {
			image: "/BRONZE.svg",
			title: "última oportunidade",
			text: "Promoção paia",
			bg: "bg-amber-800",
			shadow: "shadow-[0px_0px_58px_-5px_rgba(151,_60,_0,_0.85)]",
		},
	};

	return (
		<Dialog
			open={isOpen}
			onOpenChange={toggleOpen}
		>
			<DialogContent
				className={`h-[500px] gap-0 bg-[url(/black/black-bg.svg)] sm:h-[600px] sm:max-w-[900px] ${weeks[week()].shadow}`}
			>
				<DialogTitle hidden>PopUp Black</DialogTitle>
				<Link
					href={"/black"}
					prefetch
				>
					<div className="flex items-center justify-center">
						<Image
							width={800}
							height={200}
							src={weeks[week()].image}
							alt={weeks[week()].text}
						/>
					</div>
				</Link>

				<div className="col flex-col-reverse self-end sm:flex-row sm:gap-20">
					<DialogClose asChild>
						<Button
							variant={"ghost"}
							className="w-max"
						>
							Perder Oportunidade
						</Button>
					</DialogClose>
					<DialogClose asChild>
						<Link
							prefetch
							className={buttonVariants({
								variant: "mc",
								className: `w-full text-white ${weeks[week()].bg} uppercase italic`,
							})}
							href={"/black"}
						>
							Aproveitar a {weeks[week()].title}!
						</Link>
					</DialogClose>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export { PopUpBlack, type PopUpBlackProps };
