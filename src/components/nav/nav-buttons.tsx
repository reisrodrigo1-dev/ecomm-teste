'use client'
import { ButtonCart } from "@/components/buttons/button-cart";
import { ButtonHelpCenter } from "@/components/buttons/button-help-center";
import { ButtonLogin } from "@/components/buttons/button-login";
import { ButtonStudentArea } from "@/components/buttons/button-student-area";
import { ButtonUser } from "@/components/buttons/button-user";
import { useSession } from "next-auth/react";

const NavButtons = () => {
	const session = useSession();
	return (
		<div className="flex items-center gap-3">
			{!session && <ButtonLogin />}
			{session && <ButtonUser />}
			<ButtonStudentArea />
			<ButtonHelpCenter />
			<ButtonCart />
		</div>
	);
};

export { NavButtons };
