// import { CartError } from "@/errors";
// import { useCart } from "@/store/cart-store";
// import { useMutation } from "@tanstack/react-query";

// const handleDeleteFromCart = () => {
//     const { orderId, updateSubtotal, products } = useCart();

    
// 	return useMutation({
// 		mutationKey: ["delete-from-cart"],
// 		mutationFn: ({sku}:{sku: string}) => {
// 		if (!orderId) throw new CartError("NO_ORDER_ID");
		
//         const prev = products;
// 		const updatedProducts = prev.filter((item) => item.SKU !== sku);

// 		set({ products: updatedProducts });

// 		try {
// 			await deleteCartItem({ orderId: orderId, sku });
// 			updateSubtotal();
// 			toast.success("Item removido com sucesso!");

// 			if (updatedProducts.length === 0) set({ orderId: null });
// 		} catch (e) {
// 			set({ products: prev });
// 			toast.error("Erro ao remover item");
// 		}
//         },
// 	});
// };
