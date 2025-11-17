"use client";
import { TeacherCoordinatorBadge } from "@/components/teacher/teacher-coordinator-badge";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface TeacherCardProps {
	teacher: Teacher;
	openOverView: boolean;
	IsCoordinator?: boolean;
}

const TeacherCard = ({
	teacher,
	openOverView,
	IsCoordinator,
}: TeacherCardProps) => {
	const instagram = teacher.Instagram?.replace("@", "");

	return (
		<div className="group col min-h-[170px] w-full max-w-[650px] cursor-pointer gap-3 rounded-xl border p-4 transition-all duration-200 hover:bg-foreground/5">
			<div className="flex items-center justify-between ">
				<div className="flex gap-4">
					<picture className="overflow-hidden rounded-full">
						<Image
							width={70}
							height={70}
							alt={teacher.Name}
							src={teacher.TeacherFormalPhotoFileUrl}
						/>
					</picture>
					<div className="col justify-center text-start">
						<div className="flex items-center gap-5">
							<h3 className="font-semibold text-lg">{teacher.Name}</h3>
							{IsCoordinator && <TeacherCoordinatorBadge />}
						</div>
						<Link
							target="_blank"
							href={`https://instagram.com/${instagram}`}
							className="font-light text-blue-700 text-sm underline dark:text-sky-300"
						>
							@{instagram}
						</Link>
					</div>
				</div>
				<ChevronDown
					data-open={openOverView}
					className="transition-all data-[open=true]:rotate-180"
				/>
			</div>
			<p
				data-open={openOverView}
				className="interpolation-teacher"
			>
				{teacher.About ?? "O professor não possui resumo..."}
			</p>
		</div>
	);
};

export { TeacherCard, type TeacherCardProps };
