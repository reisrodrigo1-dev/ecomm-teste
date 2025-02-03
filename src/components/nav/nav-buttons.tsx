'use client'
import { useModal } from "@/context/modal-context";
import { Question, ShoppingCart, User } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { memo } from "react";
import DATA from "../../constants/nav-constants.json";
import { CustomTooltip } from "../tooltip/custom-tooltip";
import { Button } from "../ui/button";

interface NavButtonsProps { }


const NavButtons = memo((props: NavButtonsProps) => {
    const { HELP_CENTER, LOGIN_BUTTON, CART } = DATA;
    const { handleOpenCartModal, handleOpenLoginModal } = useModal();
    return (
        <div className="flex gap-3">
            <CustomTooltip content={LOGIN_BUTTON.TOOL_TIP_TEXT}>
                <Button variant={'secondary'}>

                    <User size={20} />
                </Button>
            </CustomTooltip>
            <CustomTooltip content={HELP_CENTER.TOOL_TIP_TEXT}>
                <Link href={HELP_CENTER.LINK}>
                    <Button variant={'secondary'}>
                        <Question weight="fill" size={20} />
                    </Button>
                </Link>
            </CustomTooltip>
            <CustomTooltip content={CART.TOOL_TIP_TEXT}>
                <Button onClick={handleOpenCartModal} variant={'secondary'}>
                    <ShoppingCart size={20} />
                </Button>
            </CustomTooltip>
        </div>
    );
});

export { NavButtons, type NavButtonsProps };