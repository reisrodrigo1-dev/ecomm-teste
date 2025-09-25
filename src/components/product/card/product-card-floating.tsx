"use client";
import { Sku } from "@/components/SKU/sku";
import { CourseAttributes } from "@/components/pages/attributes/course-attributes";
import { Button } from "@/components/ui/button";
import { buyButtonText, colorMap } from "@/constants/products-data";
import { toastData } from "@/constants/toast-data";
import { priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/ssr";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface ProductCardFloatingProps {
	product: Product;
}

const ProductCardFloating = ({ product }: ProductCardFloatingProps) => {
	const [isLoading, setIsLoading] = useState(false);
	const { addCartItem } = useCart();
	const { push } = useRouter();

	const handleAddToCart = async () => {
		setIsLoading(true);

		try {
			const data = await addCartItem({ URLKey: product.URLKey });
			setIsLoading(false);
			if (data?.redirect) return push(data.redirect);
			return;
		} catch {
			toast.error(toastData.cart.error.duplicateItem);
		}

		setIsLoading(false);

		return;
	};

	const buttonColor =
		colorMap[product.ApiEcommerceFrontEndTypes]?.color || null;

	return (
		<div className="sticky top-40 h-max rounded-2xl bg-muted p-5 px-10 shadow-black/25 shadow-md">
			{product.Price <= 0 && (
				<div className="col items-center gap-5">
					<span className="font-medium text-2xl">GRÁTIS!</span>
					<Button
						onClick={handleAddToCart}
						disabled={isLoading}
						className={`text-xl hover:${buttonColor} transition-all duration-200 hover:brightness-75 ${buttonColor}`}
					>
						{!isLoading && buyButtonText}
						{isLoading && <SpinnerGapIcon className="animate-spin" />}
					</Button>
					<Sku SKU={product.SKU} />
				</div>
			)}
			{product.Price > 0 && (
				<div className="col gap-5">
					<span>
						de <s>{priceBr(product.Price)}</s> por{" "}
						{priceBr(product.SpecialPrice)}
					</span>
					<h4 className="text-4xl ">
						12x de {priceBr(product.SpecialPrice / 12)}
					</h4>
					<Button
						onClick={handleAddToCart}
						disabled={isLoading}
						className={`text-xl hover:${buttonColor} transition-all duration-200 hover:brightness-75 ${buttonColor}`}
					>
						{!isLoading && buyButtonText}
						{isLoading && <SpinnerGapIcon className="animate-spin" />}
					</Button>
					<CourseAttributes
						ProductEcommerceAttributes={product.ProductEcommerceAttributes}
					/>
					<Sku SKU={product.SKU} />
				</div>
			)}
		</div>
	);
};

export { ProductCardFloating };
