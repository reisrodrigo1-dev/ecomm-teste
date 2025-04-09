"use client";
import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";
import DATA from "../../constants/nav-constants.json";
import { useModal } from "@/store/modal-store";

interface ButtonLoginProps {}

const ButtonLogin = () => {
	const { handleLoginModalOpen } = useModal();

	return (
		<CustomTooltip content={DATA.LOGIN_BUTTON.TOOL_TIP_TEXT}>
			<Button
				onClick={handleLoginModalOpen}
				variant={"secondary"}
				className="aspect-square w-max rounded-full"
			>
				<User size={20} />
			</Button>
		</CustomTooltip>
	);
};

export { ButtonLogin, type ButtonLoginProps };
