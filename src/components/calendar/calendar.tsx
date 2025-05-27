import { Files, FilesIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

interface CalendarProps {
	calendar: Calendar[];
}

const Calendar = ({ calendar }: CalendarProps) => {
	return (
		<div className="w-full divide-y divide-amber-400 rounded-2xl bg-neutral-100/40 p-4">
			{calendar.map((item) => (
				<div
					key={item.id}
					className="flex items-center justify-evenly gap-40 py-5 font-semibold text-xl"
				>
					<div className="flex w-full max-w-[250px] justify-between text-4xl text-red-900">
						<span className="">
							{item.day} / {item.month}
						</span>
					</div>
					<p className="text-white/90">{item.content}</p>
					<div className="flex flex-1 items-end justify-end">
						{item.link && (
							<Link href={item.link}>
								<FilesIcon size={48} />
							</Link>
						)}
					</div>
				</div>
			))}
		</div>
	);
};

export { Calendar, type CalendarProps };
