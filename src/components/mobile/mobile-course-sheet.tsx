import { SubNavMenuChildRender } from "@/components/menu/navigation-menu-render";
import { MobileNavigationMenuRender } from "@/components/mobile/mobile-navigation-menu-render";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { List } from "@phosphor-icons/react/dist/ssr";

interface MobileCourseSheetProps {}

const MobileCourseSheet = (props: MobileCourseSheetProps) => {
	return (
		<Sheet>
			<SheetTrigger>
				<List
					className="opacity-45"
					size={24}
				/>
			</SheetTrigger>
			<SheetContent side="left">
				<SheetHeader>
					<SheetTitle>Cursos</SheetTitle>
					<SheetDescription>Cursos e links úteis</SheetDescription>
				</SheetHeader>
				<MobileNavigationMenuRender />
			</SheetContent>
		</Sheet>
	);
};

export { MobileCourseSheet, type MobileCourseSheetProps };
