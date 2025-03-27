"use client";
import { Spinner } from "@/components/special/spinner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { UserOrders } from "@/components/user/user-orders";

import { ListBullets } from "@phosphor-icons/react/dist/ssr";
import { Suspense } from "react";

const ButtonOrders = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={"ghost"} className="w-full p-0">
          <div className="mx-2 flex w-full items-center justify-between gap-5">
            <ListBullets size={24} />
            <span className="text-xs ">Meus Pedidos</span>
          </div>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[800px] w-full overflow-hidden sm:max-w-[900px]">
        <DialogHeader>
          <DialogTitle>Pedidos</DialogTitle>
          <DialogDescription>
            Veja a lista de todos seus pedidos!
          </DialogDescription>
        </DialogHeader>
        <Suspense fallback={<Spinner />}>
          <UserOrders />
        </Suspense>
      </DialogContent>
    </Dialog>
  );
};

export { ButtonOrders };
