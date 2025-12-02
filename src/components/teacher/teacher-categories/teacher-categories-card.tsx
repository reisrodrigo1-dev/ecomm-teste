import Image from "next/image";
import Link from "next/link";

interface TeacherCategoriesCardProps extends TeacherCategories {}

const TeacherCategoriesCard = ({
	TeacherFormalPhotoFileUrl,
	Name,
	About,
	Instagram,
}: TeacherCategoriesCardProps) => {
	const instagram = Instagram?.replace("@", "");

	return (
		<div className="group col relative h-100 w-72 items-center justify-end overflow-hidden rounded-xl border p-5 text-center transition-all bg-[#BDB8B8]">
			<div className="absolute inset-0">
				<Image
					fill
					alt={`${Name} background`}
					src={TeacherFormalPhotoFileUrl ?? ""}
					className="object-cover duration-150 group-hover:blur-xs"
				/>
				<div className="absolute inset-0 bg-linear-to-t from-8% to-45% from-black to-transparent group-hover:to-100%" />
			</div>
			<div className="z-20 line-clamp-5 text-white opacity-0 duration-150 group-hover:opacity-100">
				{About && <p className="mt-2 text-sm">{About}</p>}
			</div>
			<div className="relative z-10 text-white group-hover:opacity-0">
				<div>
					<p className="font-bold font-sora text-lg">{Name}</p>
					{instagram && (
						<Link
							target="_blank"
							href={`https://instagram.com/${instagram}`}
							className="w-max font-light underline"
						>
							@{instagram}
						</Link>
					)}
				</div>
			</div>
		</div>
	);
};

export { TeacherCategoriesCard, type TeacherCategoriesCardProps };
