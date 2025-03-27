"use client";
import { CheckoutProductCard } from "@/components/checkout/checkout-product-card";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useEffect } from "react";

interface CheckoutProductsListProps {}

const CheckoutProductsList = (props: CheckoutProductsListProps) => {
  const { products } = useCart();
  const { resetCoupon, Coupon } = useCoupon();

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (Coupon) {
      resetCoupon();
    }
  }, []);
  return (
    <div className="col gap-4 text-primary">
      {products.map((product) => (
        <CheckoutProductCard product={product} key={product.SKU} />
      ))}
    </div>
  );
};

export { CheckoutProductsList, type CheckoutProductsListProps };
