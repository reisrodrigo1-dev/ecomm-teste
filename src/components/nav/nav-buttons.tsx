import { ButtonCart } from "@/components/buttons/button-cart";
import { ButtonHelpCenter } from "@/components/buttons/button-help-center";
import { ButtonLogin } from "@/components/buttons/button-login";
import { ButtonStudentArea } from "@/components/buttons/button-student-area";
import { ButtonUser } from "@/components/buttons/button-user";
import serviceSession from "@/services/service-session";

const NavButtons = async () => {
	const session = await serviceSession();

	return (
		<div className="flex items-center gap-3">
			{session?.user && <ButtonUser />}
			{!session?.user && <ButtonLogin />}
			<ButtonStudentArea />
			<ButtonHelpCenter />
			<ButtonCart />
		</div>
	);
};

export { NavButtons };
