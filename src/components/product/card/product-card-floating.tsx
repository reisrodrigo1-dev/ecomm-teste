"use client";
import { CourseAttributes } from "@/components/pages/attributes/course-attributes";
import { Button } from "@/components/ui/button";
import { colorMap } from "@/constants/products-data";
import { priceBr } from "@/lib/utils";
import serviceSession from "@/services/service-session";
import { useModal } from "@/store/modal-store";
import { useProductTree } from "@/store/product-tree-store";
import { SpinnerGap } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { toast } from "sonner";

interface ProductCardFloatingProps {
	product: Product;
}

const ProductCardFloating = ({ product }: ProductCardFloatingProps) => {
	const buttonColor = colorMap[product.ApiEcommerceFrontEndTypes] || null;
	const [isLoading, setIsLoading] = useState(false);
	const { handleLoginModalOpen } = useModal();
	const { addProduct } = useProductTree();

	const handleAddToCart = async () => {
		const session = await serviceSession();
		if (session) {
			setIsLoading(true);

			try {
				await addProduct({ product });
				setIsLoading(false);
			} catch {}
			setIsLoading(false);
			return;
		}

		handleLoginModalOpen();
		return toast.error("Faça login primeiro");
	};

	return (
		<div className="col sticky top-40 h-max gap-5 rounded-2xl bg-muted p-5 px-10 shadow-black/25 shadow-md">
			<span>
				de <s>{priceBr(product.Price)}</s> por {priceBr(product.SpecialPrice)}
			</span>
			<h4 className="text-4xl ">12x de {priceBr(product.SpecialPrice / 12)}</h4>
			<Button
				onClick={handleAddToCart}
				disabled={isLoading}
				className={`text-xl hover:${buttonColor} transition-all duration-200 hover:brightness-75 ${buttonColor}`}
			>
				{!isLoading && "Matricule-se!"}
				{isLoading && <SpinnerGap className="animate-spin" />}
			</Button>
			<CourseAttributes
				ProductEcommerceAttributes={product.ProductEcommerceAttributes}
			/>
			<i className="font-thin text-xs">SKU: {product.SKU}</i>
		</div>
	);
};

export { ProductCardFloating };
