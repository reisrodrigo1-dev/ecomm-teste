import { ButtonCart } from "@/components/buttons/button-cart";
import { ButtonHelpCenter } from "@/components/buttons/button-help-center";
import { ButtonLogin } from "@/components/buttons/button-login";
import { ButtonStudentArea } from "@/components/buttons/button-student-area";
import { ButtonUser } from "@/components/buttons/button-user";
import type { Session } from "next-auth";
import { memo } from "react";

const NavButtons = memo(({ session }: { session: Session | null }) => {
	return (
		<div className="flex items-center gap-3">
			{!session?.user && <ButtonLogin />}
			{session?.user && <ButtonUser user={session.user} />}
			<ButtonStudentArea />
			<ButtonHelpCenter />
			<ButtonCart />
		</div>
	);
});

export { NavButtons };
