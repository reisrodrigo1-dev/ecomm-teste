import Image from "next/image";

interface TeacherCardProps {
	teacher: Teacher;
}

const TeacherCard = ({ teacher }: TeacherCardProps) => {
	return (
		<div className="group z-20 relative flex h-[200px] w-[500px] justify-center gap-2 rounded-xl border p-4 *:transition-all *:duration-200 last:z-20">
			<picture className="overflow-hidden rounded-full group-hover:scale-105">
				<Image
					width={160}
					height={160}
					alt={teacher.Name}
					src={teacher.TeacherFormalPhotoFileUrl}
				/>
			</picture>
			<div className="col gap-6">
				<h3 className="max-w-[270px] font-semibold text-xl ">{teacher.Name}</h3>
				<p className="line-clamp-3 max-w-[270px]">{teacher.About}</p>
			</div>
		</div>
	);
};

export { TeacherCard, type TeacherCardProps };
