import { ButtonCart } from "@/components/buttons/button-cart";
import { ButtonHelpCenter } from "@/components/buttons/button-help-center";
import { ButtonLogin } from "@/components/buttons/button-login";
import { ButtonStudentArea } from "@/components/buttons/button-student-area";
import { ButtonUser } from "@/components/buttons/button-user";
import serviceSession from "@/services/service-session";
import { Suspense, memo } from "react";
import { SearchBar } from "../header/search-bar";

const NavButtons = async () => {
	// const session = await serviceSession();
	return (
		<div className="flex items-center gap-3">
			{/* {!session?.user && <ButtonLogin />} */}

			<ButtonUser />
			<ButtonStudentArea />
			<ButtonHelpCenter />
			<ButtonCart />
		</div>
	);
};

export { NavButtons };
