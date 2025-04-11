"use client";
import { Price } from "@/components/price/price";
import { Spinner } from "@/components/special/spinner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { productGroup } from "@/constants/products-data";
import { toastData } from "@/constants/toast-data";
import { priceBr, selectPmg } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { useProductTree } from "@/store/product-tree-store";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { type FormEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ProductTree = () => {
	const [loading, setLoading] = useState(false);
	const { fetchCartItems, addCartItem } = useCart();
	const { register, watch } = useForm({});

	const session = useSession();

	const { isOpen, product, handleTreeOpen } = useProductTree();

	const selectedSku = watch("sku") ?? product?.Children[0].ProductChildSku;

	const selectedProduct = product?.Children.find(
		(item) => item.ProductChildSku === selectedSku,
	);

	const isDeepPmg = product?.Children.find(
		(item) => item.ProductGroupId === productGroup.PMG,
	);

	useEffect(() => {
		if (session.status === "authenticated") {
			fetchCartItems();
		}
	}, [session.status, fetchCartItems]);

	const handleAddToCart = async (e: FormEvent) => {
		e.preventDefault();

		if (product) {
			const updatedProduct = selectPmg({
				product,
				selectedSku,
			});
			setLoading(true);
			try {
				await addCartItem({
					URLKey: updatedProduct.URLKey,
					childProduct: updatedProduct,
				});

				setLoading(false);
				return handleTreeOpen();
			} catch {
				toast.error(toastData.generic.error);
				return setLoading(false);
			}
		}

		return toast.error(toastData.generic.error);
	};

	return (
		<Dialog
			onOpenChange={handleTreeOpen}
			open={isOpen}
		>
			<DialogContent className="bg-background sm:max-w-2xl">
				<DialogHeader>
					<DialogTitle>Selecione o produto filho</DialogTitle>
					<DialogDescription>Escolha um dos produtos!</DialogDescription>
				</DialogHeader>

				{!product && <Spinner />}

				{product && (
					<section className="flex w-full justify-between gap-20">
						<div className="col h-full flex-1 justify-between">
							<AspectRatio
								ratio={16 / 9}
								className="w-full "
							>
								<Image
									alt={product.Name}
									fill
									className="rounded-xl"
									src={product.SmallImageUrl}
								/>
							</AspectRatio>
							{selectedProduct && (
								<p className="col text-end text-muted-foreground text-sm">
									<span>{priceBr(selectedProduct.SpecialPrice)}</span>
									<span>
										12x{" "}
										<strong className="text-2xl">
											{priceBr(selectedProduct.SpecialPrice / 12)}
										</strong>
									</span>
								</p>
							)}
						</div>

						<form
							id="tree-form"
							onSubmit={handleAddToCart}
							className="col gap-10"
						>
							<div className="col justify-around gap-5">
								{!isDeepPmg &&
									product?.Children.map((item, i) => (
										<div
											key={item.ProductGroupChildId}
											className="h-max"
										>
											<Input
												defaultChecked={i === 0}
												type="radio"
												className="peer sr-only"
												value={item.ProductChildSku}
												id={item.ProductChildSku}
												{...register("sku")}
											/>
											<Label
												className="btn-outline max-w-[300px] text-center leading-5 transition-colors peer-checked:bg-accent-primary peer-checked:text-muted peer-data-[state=checked]:text-destructive-foreground"
												htmlFor={item.ProductChildSku}
											>
												{item.Name}
											</Label>
										</div>
									))}
								{!!isDeepPmg &&
									isDeepPmg.Children.map((item, i) => (
										<div
											key={item.ProductGroupChildId}
											className="h-max"
										>
											<Input
												defaultChecked={i === 0}
												type="radio"
												className="peer sr-only"
												value={item.ProductChildSku}
												id={item.ProductChildSku}
												{...register("sku")}
											/>
											<Label
												className="btn-outline max-w-[300px] text-center leading-5 transition-colors peer-checked:bg-accent-primary peer-checked:text-muted peer-data-[state=checked]:text-destructive-foreground"
												htmlFor={item.ProductChildSku}
											>
												{item.Name}
											</Label>
										</div>
									))}
							</div>
							<div className="flex justify-between">
								<Button
									form="tree-form"
									variant={"outline"}
									type="submit"
									disabled={loading}
								>
									{loading && <Spinner />}
									{!loading && "Selecionar item"}
								</Button>
								<DialogClose asChild>
									<Button variant={"mc"}>Fechar</Button>
								</DialogClose>
							</div>
						</form>
					</section>
				)}
			</DialogContent>
		</Dialog>
	);
};

export { ProductTree };
