"use client";
import { CheckoutTypeSelector } from "@/components/checkout/checkout-type-selector";
import { BilletAddressWrapper } from "@/components/form/billet-address-wrapper";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { PixModal } from "@/components/pix/pix-modal";
import { Form } from "@/components/ui/form";
import {
  type TCheckoutSchema,
  checkoutSchema,
  creditCardSchema,
} from "@/lib/checkout-validation";
import { checkoutPix } from "@/services/service-checkout";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { usePix } from "@/store/pix-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Barcode, CreditCard } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { orderId, resetCart } = useCart();
  const { Coupon } = useCoupon();
  const { info, setPixInfo, handleModalOpen, isModalOpen } = usePix();
  const form = useForm<TCheckoutSchema>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      cardNumber: "",
      cvc: "",
      document: "",
      expireDate: "",
      installment: "",
      name: "",
      paymentMethod: "card",
      cardType: "recurrent",
    },
  });

  const finalizeCheckout = async (data: TCheckoutSchema) => {
    switch (data.paymentMethod) {
      case "card": {
        const test = creditCardSchema.parse(data);

        console.log(test);
        break;
      }
      case "pix": {
        if (orderId) {
          try {
            const res = await checkoutPix({
              Coupon,
              OrderId: orderId,
            });
            setPixInfo(res);
            resetCart();
          } catch {
            toast.error("Erro ao concluir compra...");
          }
        }
        break;
      }
      case "billet":
        console.log("boleto");
        break;
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(finalizeCheckout)}
        id="checkout-form"
        className="col"
      >
        <div className="flex justify-between">
          <CheckoutTypeSelector
            register={form.register}
            value="card"
            defaultChecked
            label="Cartão"
            name="paymentMethod"
            Icon={CreditCard}
          />

          <CheckoutTypeSelector
            register={form.register}
            value="billet"
            label="Boleto"
            name="paymentMethod"
            Icon={Barcode}
          />

          <CheckoutTypeSelector
            register={form.register}
            value="pix"
            label="PIX"
            name="paymentMethod"
            img={{ name: "Icone pix", src: "/icons/pix.svg" }}
          />
        </div>
        <PixModal handleOpen={handleModalOpen} open={isModalOpen} info={info} />
        <CreditCardFieldsWrapper form={form} />
        <BilletAddressWrapper form={form} />
      </form>
    </Form>
  );
}
