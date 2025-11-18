"use client";
import { Spinner } from "@/components/special/spinner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { productGroup } from "@/constants/products-data";
import { toastData } from "@/constants/toast-data";
import { cn, priceBr, selectPmg } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { useProductTree } from "@/store/product-tree-store";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ProductTree = () => {
	const [loading, setLoading] = useState(false);
	const [isDescriptionShow, setIsDescriptionShow] = useState(false);

	const { addCartItem } = useCart();

	const { register, watch } = useForm();
	const { push } = useRouter();

	const { isOpen, product, handleTreeOpen } = useProductTree();

	const selectedSku = watch("sku") ?? product?.Children[0].ProductChildSku;

	const selectedProduct =
		product?.Children.find((item) => item.ProductChildSku === selectedSku) ??
		product?.Children[0];

	const isDeepPmg = product?.Children.find(
		(item) => item.ProductGroupId === productGroup.PMG,
	);

	const handleAddToCart = async (e: FormEvent) => {
		e.preventDefault();

		if (product) {
			const updatedProduct = selectPmg({
				product,
				selectedSku,
			});
			setLoading(true);
			const result = await addCartItem({
				URLKey: updatedProduct.URLKey,
				childProduct: updatedProduct,
			});

			setLoading(false);
			handleTreeOpen();
			if (result?.redirect) push(result.redirect);
			return;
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
					<DialogTitle>Selecione o Produto</DialogTitle>
					<DialogDescription>Escolha um dos produtos!</DialogDescription>
				</DialogHeader>

				{!product && <Spinner />}

				{product && (
					<section className="flex w-full justify-between gap-20">
						<div className="col h-full flex-1 justify-between">
							<div>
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
								<span className="font-extralight font-poppins text-foreground/40 text-xs italic">
									SKU: {selectedProduct?.ProductChildSku}
								</span>
							</div>
							{selectedProduct?.SpecialPrice && (
								<p className="col text-muted-foreground text-sm">
									<span>{priceBr(selectedProduct.SpecialPrice)}</span>
									<span>
										<strong className="text-2xl">
											{priceBr(selectedProduct.SpecialPrice / 12)}
										</strong>{" "}
										12x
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
						</form>
					</section>
				)}
				<DialogFooter className="sm:flex-col">
					<div
						className={cn(
							"flex items-center gap-5",
							selectedProduct?.Description ? "justify-between" : "justify-end",
						)}
					>
						{selectedProduct?.Description && (
							<>
								<Button
									onClick={() => setIsDescriptionShow(!isDescriptionShow)}
									variant={"link"}
									className="p-0"
								>
									Ver detalhes do produto
								</Button>
								<Separator className="w-full shrink" />
							</>
						)}
						<Button
							className="self-end text-white"
							form="tree-form"
							variant={"mc"}
							type="submit"
							disabled={loading}
						>
							{loading && <Spinner />}
							{!loading && "Selecionar item"}
						</Button>
					</div>
					{isDescriptionShow && (
						<p
							className="text-justify"
							// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
							dangerouslySetInnerHTML={{
								__html: selectedProduct?.Description ?? "",
							}}
						/>
					)}
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export { ProductTree };
