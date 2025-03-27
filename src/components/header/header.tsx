import { headers } from "next/headers";
import { Nav } from "../nav/nav";
import { NavMobile } from "../nav/nav-mobile";

const Header = async () => {
  const header = await headers();
  const userAgent = header.get("user-agent");
  const isMobile = userAgent?.match(
    /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i
  );

  if (isMobile) {
    return (
      <header className="sticky top-0 z-30 flex bg-background px-6 py-2 shadow-md transition-colors duration-300">
        <NavMobile />
      </header>
    );
  }

  return (
    <header className="fixed top-2 z-30 self-center rounded-full border-white/5 bg-popover-foreground/75 py-4 backdrop-blur-lg dark:bg-popover/75">
      <Nav />
    </header>
  );
};

export { Header };
