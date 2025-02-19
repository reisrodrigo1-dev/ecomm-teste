import { Popover, PopoverTrigger } from "@/components/ui/popover";
import type { ReactNode } from "react";

interface UserPopoverProps {
	children: ReactNode;
}

const UserPopover = ({ children }: UserPopoverProps) => {
	return (
		<Popover>
			<PopoverTrigger asChild>{children}</PopoverTrigger>
		</Popover>
	);
};

export { UserPopover, type UserPopoverProps };
