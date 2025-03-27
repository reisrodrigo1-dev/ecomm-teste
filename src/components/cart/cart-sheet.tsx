"use client";
import { priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { ShoppingCart } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { type ReactNode, useEffect } from "react";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { CartProductCard } from "./cart-product-card";

interface CartSheetProps {
  children: ReactNode;
}

const CartSheet = ({ children }: CartSheetProps) => {
  const { products, subtotal } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="col gap-0 p-0">
        <SheetHeader className="border-b border-b-gray-400/20 p-6">
          <SheetTitle className="flex items-center gap-4">
            <ShoppingCart
              size={24}
              weight="fill"
              className="text-accent-primary"
            />
            <span>
              {products.length > 1
                ? `${products.length} items`
                : products.length === 1 && "1 item"}
            </span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Barra lateral de carrinho
          </SheetDescription>
        </SheetHeader>
        <div className="col flex-1 items-center gap-3 overflow-auto p-3">
          {products.map((items) => (
            <CartProductCard product={items} key={items.SKU} />
          ))}

          {products.length <= 0 && <div>Não há items no carrinho</div>}
        </div>
        {products.length > 0 && (
          <SheetFooter className="p-4 sm:justify-center">
            <SheetClose asChild>
              <Button asChild variant={"mc"} className="flex w-full">
                <Link href={"/carrinho"}>Carrinho ({priceBr(subtotal)})</Link>
              </Button>
            </SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};

export { CartSheet, type CartSheetProps };
