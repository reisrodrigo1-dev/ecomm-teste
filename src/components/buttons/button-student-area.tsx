import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import DATA from "@/constants/nav-constants.json";
import { Student } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const ButtonStudentArea = () => {
	const { STUDENT_AREA } = DATA;

	return (
		<CustomTooltip content={STUDENT_AREA.TOOL_TIP_TEXT}>
			<Button
				variant={"secondary"}
				className="relative aspect-square rounded-full p-0"
				asChild
			>
				<Link
					href={STUDENT_AREA.LINK}
					target="_blank"
				>
					<Student />
				</Link>
			</Button>
		</CustomTooltip>
	);
};

export { ButtonStudentArea };
