import { LoginModal } from "@/components/auth/login/login-modal";
import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";
import DATA from "../../constants/nav-constants.json";

interface ButtonLoginProps {}

const ButtonLogin = () => {
	return (
		<CustomTooltip content={DATA.LOGIN_BUTTON.TOOL_TIP_TEXT}>
			<LoginModal>
				<Button
					variant={"secondary"}
					className="aspect-square w-max rounded-full"
				>
					<User size={20} />
				</Button>
			</LoginModal>
		</CustomTooltip>
	);
};

export { ButtonLogin, type ButtonLoginProps };
