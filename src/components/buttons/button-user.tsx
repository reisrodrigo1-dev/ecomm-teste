import { ButtonConfig } from "@/components/buttons/button-config";
import { ButtonLogout } from "@/components/buttons/button-logout";
import { ButtonOrders } from "@/components/buttons/button-orders";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import serviceSession from "@/services/service-session";
import { PopoverArrow, PopoverPortal } from "@radix-ui/react-popover";
import { Suspense } from "react";

const ButtonUser = async () => {
  const session = await serviceSession();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant={"secondary"}>
          <span>{session?.user.Name}</span>
        </Button>
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverContent align="end" className="w-max">
          <PopoverArrow className="fill-border" />
          <ul>
            <li>
              <Suspense fallback={"carregando..."}>
                <ButtonOrders />
              </Suspense>
            </li>
            <li>
              <ButtonConfig />
            </li>
            <li>
              <ButtonLogout />
            </li>
          </ul>
        </PopoverContent>
      </PopoverPortal>
    </Popover>
  );
};

export { ButtonUser };
