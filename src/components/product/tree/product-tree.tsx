"use client";
import { Spinner } from "@/components/special/spinner";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogOverlay,
	DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/store/cart-store";
import { useProductTree } from "@/store/product-tree-store";
import Image from "next/image";
import { type FormEvent, useState } from "react";
import { useForm } from "react-hook-form";

const ProductTree = () => {
	const { handleisOpen, isOpen, product, addProduct } = useProductTree();

	const { register, watch } = useForm({});

	const handleAddToCart = async (e: FormEvent) => {
		e.preventDefault();
		const value = watch("sku");
		const newProduct = product?.Children.find((item) => item.SKU === value);

		if (newProduct && product) {
			console.log(product.SmallImageUrl);
			addProduct({
				product: { ...newProduct, SmallImageUrl: product.SmallImageUrl },
			});
		}
	};

	return (
		<Dialog
			onOpenChange={handleisOpen}
			open={isOpen}
		>
			<DialogContent className="w-max max-w-4xl bg-background">
				<DialogHeader>
					<DialogTitle>Selecione o produto filho</DialogTitle>
					<DialogDescription>Escolha um dos produtos!</DialogDescription>
				</DialogHeader>

				{!product && <Spinner />}

				{product && (
					<form
						id="tree-form"
						onSubmit={handleAddToCart}
						className="flex w-max gap-10"
					>
						<Image
							alt={product.Name}
							width={200}
							height={200}
							className="rounded-xl"
							src={product.SmallImageUrl}
						/>

						<div className="col justify-around gap-5">
							{product?.Children.map((item, i) => (
								<div
									key={item.ProductId}
									className="h-max"
								>
									<Input
										defaultChecked={i === 0}
										type="radio"
										className="peer sr-only"
										value={item.SKU}
										id={item.SKU}
										{...register("sku")}
									/>
									<Label
										className="btn-outline max-w-[300px] text-center leading-5 transition-colors peer-checked:bg-accent-primary peer-checked:text-muted peer-data-[state=checked]:text-destructive-foreground"
										htmlFor={item.SKU}
									>
										{item.Name}
									</Label>
								</div>
							))}
						</div>
					</form>
				)}

				<DialogFooter>
					<Button
						form="tree-form"
						variant={"outline"}
						type="submit"
					>
						Selecionar item
					</Button>
					<DialogClose asChild>
						<Button variant={"mc"}>Fechar</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export { ProductTree };
