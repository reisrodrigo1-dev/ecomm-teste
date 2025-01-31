import { House, Person, User } from "@phosphor-icons/react/dist/ssr";
import { headers } from "next/headers";
import Link from "next/link";
import { Button } from "../ui/button";

const MobileFooter = async () => {
    const header = await headers()
    const userAgent = header.get('user-agent')
    const isMobile = userAgent?.match(/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i)

    if (isMobile) {

        return (
            <div className="[&_a_button]:col fixed bottom-0 flex w-full justify-around border-neutral-700/20 border-t bg-background px-4 py-5 dark:border-neutral-700/70">
                <Link href={'/'} >
                    <Button variant={'link'} >
                        <p className="col items-center justify-center gap-2">
                            <House size={28} />
                            Início
                        </p>
                    </Button>
                </Link>
                <Link href={'/'} >
                    <Button variant={'link'} >
                        <p className="col items-center justify-center gap-2">
                            <House size={28} />
                            Area do aluno
                        </p>
                    </Button>
                </Link>
                {/* TODO - make student modal */}
                <Button variant={'link'} >

                    <p className="col text items-center justify-center gap-2">
                        <User size={28} />
                        Entrar
                    </p>
                </Button>
            </div>
        );
    }
};

export { MobileFooter };