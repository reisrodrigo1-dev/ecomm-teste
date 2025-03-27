import { InputSelectAddress } from "@/components/form/input/input-select-address";
import { Button } from "@/components/ui/button";
import type { TCheckoutSchema } from "@/lib/checkout-validation";
import { AnimatePresence, motion } from "motion/react";
import type { UseFormReturn } from "react-hook-form";

interface BilletAddressWrapperProps {
  form: UseFormReturn<TCheckoutSchema>;
}

const BilletAddressWrapper = ({ form }: BilletAddressWrapperProps) => {
  const isBillet = form.watch("paymentMethod");

  return (
    <AnimatePresence mode="sync">
      {isBillet === "billet" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: 1,
            height: "fit-content",
            transition: { duration: 0.2 },
          }}
          exit={{
            opacity: 0,
            height: 0,
            transition: { duration: 1, type: "spring" },
          }}
          transition={{ duration: 1, type: "tween" }}
          key="billet"
          className="overflow-hidden"
        >
          <div className="gap-2 gap-y-3 p-1 py-4 md:grid-cols-5 lg:grid">
            <InputSelectAddress
              name="AddressId"
              control={form.control}
              className="col-span-3"
            />
            <Button type="button" className="col-span-2 bg-accent-primary">
              Adicionar outro endereço
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export { BilletAddressWrapper, type BilletAddressWrapperProps };
