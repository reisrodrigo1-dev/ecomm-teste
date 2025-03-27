import { ButtonCart } from "@/components/buttons/button-cart";
import { ButtonHelpCenter } from "@/components/buttons/button-help-center";
import { ButtonLogin } from "@/components/buttons/button-login";
import { ButtonStudentArea } from "@/components/buttons/button-student-area";
import { ButtonUser } from "@/components/buttons/button-user";
import serviceSession from "@/services/service-session";
import { memo, Suspense } from "react";
import { SearchBar } from "../header/search-bar";

interface NavButtonsProps {}

const NavButtons = memo(async (_props: NavButtonsProps) => {
  const session = await serviceSession();
  return (
    <div className="flex items-center gap-3">
      {!session?.user && <ButtonLogin />}

      {session?.user && (
        <Suspense fallback={"carregando..."}>
          <ButtonUser />
        </Suspense>
      )}
      <ButtonStudentArea />
      <ButtonHelpCenter />
      <ButtonCart />
    </div>
  );
});

export { NavButtons, type NavButtonsProps };
