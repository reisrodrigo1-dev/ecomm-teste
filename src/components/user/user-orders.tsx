"use client";
import { Spinner } from "@/components/special/spinner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { UserOrdersDetails } from "@/components/user/user-orders-details";
import { orderStatusById } from "@/constants/orders-data";
import { cn } from "@/lib/utils";
import { getOrderDetail } from "@/services/service-orders";
import { useQuery } from "@tanstack/react-query";

const UserOrders = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["order-history"],
    queryFn: async () => await getOrderDetail(),
  });

  const statusColor = {
    1: "before:text-blue-600",
    2: "before:text-yellow-400",
    4: "before:text-green-600",
    5: "before:text-red-600",
  };

  return (
    <Accordion type="single" collapsible>
      <div className="flex w-full border-border border-b pb-4 text-muted-foreground text-sm">
        <span>Pedido</span>
        <span className="mr-40 flex-1 text-center">Status</span>
      </div>

      <div className="col max-h-[600px] items-center overflow-y-auto">
        {isLoading && (
          <div className="py-5">
            <Spinner />
            <h2 className="sr-only">Carregando...</h2>
          </div>
        )}
        {data?.map((items, i) => (
          <AccordionItem
            className="w-full"
            key={items.OrderId}
            value={items.OrderId.toString() + i}
          >
            <AccordionTrigger className="pr-2 text-sm">
              <div className="flex gap-72">
                <strong className="w-[60px]">#{items.OrderId}</strong>
                <span
                  className={cn(
                    "text-nowrap before:content-['•_']",
                    statusColor[items.OrderStatusId]
                  )}
                >
                  {orderStatusById[items.OrderStatusId]}
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="gutt rounded-b-sm bg-accent/40">
              <UserOrdersDetails
                produtos={items.Items}
                details={{ ...items }}
              />
            </AccordionContent>
          </AccordionItem>
        ))}
      </div>
    </Accordion>
  );
};

export { UserOrders };
