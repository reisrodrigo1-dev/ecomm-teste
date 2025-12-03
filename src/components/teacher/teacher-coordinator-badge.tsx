import { StarIcon } from "@phosphor-icons/react/dist/ssr";

const TeacherCoordinatorBadge = () => {
	return (
		<span className="inline-flex items-center gap-1 rounded border border-muted/30 bg-linear-to-r from-red-700 to-red-900 p-1 pr-2 uppercase">
			<StarIcon
				weight="fill"
				className="size-3 fill-white"
			/>
			<p className="font-semibold text-white text-xs">coordenador</p>
		</span>
	);
};

export { TeacherCoordinatorBadge };
