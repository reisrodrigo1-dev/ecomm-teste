"use client";
import { useModal } from "@/context/modal-context";
import {
	List,
	MagnifyingGlass,
	ShoppingCart,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

const NavMobile = () => {
	const { handleOpenCartModal } = useModal();
	return (
		<div className="flex w-full items-center justify-between">
			<div className="w-20">
				<List
					className="opacity-45"
					size={24}
				/>
			</div>
			<Link href="/">
				<picture className="flex max-h-[60px] flex-1 items-center justify-center overflow-hidden dark:grayscale dark:invert">
					<Image
						alt="meucurso logo"
						src={"/logos/meu_curso_logo.png"}
						width={175}
						height={0}
					/>
				</picture>
			</Link>
			<div className="flex w-20 justify-end gap-5">
				<Button onClick={handleOpenCartModal}>
					<ShoppingCart
						className="opacity-45"
						size={24}
					/>
				</Button>
				<MagnifyingGlass
					className="opacity-45"
					size={24}
				/>
			</div>
		</div>
	);
};

export { NavMobile };
