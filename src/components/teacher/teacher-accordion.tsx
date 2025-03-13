import { TeacherCard } from "@/components/teacher/teacher-card";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

interface TeacherAccordionProps {
	teachers: Teacher[];
}

const TeacherAccordion = ({ teachers }: TeacherAccordionProps) => {
	return (
		<Accordion
			type="single"
			collapsible
			className="rounded-xl border"
		>
			{teachers.map((teacher) => (
				<AccordionItem
					key={teacher.TeacherId}
					value={teacher.Name}
					className="p-4"
				>
					<AccordionTrigger className="w-[600px]">
						<TeacherCard teacher={teacher} />
					</AccordionTrigger>
					<AccordionContent className="w-[600px]">
						{teacher.About}
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
};

export { TeacherAccordion, type TeacherAccordionProps };
