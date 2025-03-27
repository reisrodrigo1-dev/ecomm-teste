"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart-store";
import { useMutationState } from "@tanstack/react-query";
import { usePathname } from "next/navigation";

const PaymentButton = () => {
  const path = usePathname();
  const { products } = useCart();

  const status =
    useMutationState({
      filters: {
        mutationKey: ["credit-checkout", "pix-checkout"],
        status: "pending",
      },
    }).length > 0;

  if (path === "/pagamento")
    return (
      <Button
        disabled={status || products.length <= 0}
        className="bg-accent-primary"
        type="submit"
        form="checkout-form"
      >
        Finalizar compra
      </Button>
    );
};

export { PaymentButton };
