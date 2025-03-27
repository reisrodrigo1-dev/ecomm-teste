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
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toastData } from "@/constants/toast-data";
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

  useEffect(() => {
    if (session.status === "authenticated") {
      fetchCartItems();
    }
  }, [session.status, fetchCartItems]);

  const handleAddToCart = async (e: FormEvent) => {
    e.preventDefault();
    const selectedSku = watch("sku");

    const productChildExist = product?.Children.find(
      (item) => item.ProductChildSku === selectedSku
    );

    if (productChildExist && product) {
      product.Children.map((item) => {
        if (item.ProductChildSku === selectedSku) {
          item.Selected = true;
          item.SKU = item.ProductChildSku;
        }
      });

      setLoading(true);
      try {
        await addCartItem({ URLKey: product.URLKey, childProduct: product });

        setLoading(false);
        return handleTreeOpen();
      } catch {
        toast.success(toastData.generic.error);
        return setLoading(false);
      }
    }

    return toast.error(toastData.generic.error);
  };

  return (
    <Dialog onOpenChange={handleTreeOpen} open={isOpen}>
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
                <div key={item.ProductGroupChildId} className="h-max">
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
        )}

        <DialogFooter>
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
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export { ProductTree };
