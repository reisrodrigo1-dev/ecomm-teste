import { Files } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

interface CalendarProps {
	calendar: Calendar[];
}

const Calendar = ({ calendar }: CalendarProps) => {
	return (
		<div className="w-max divide-y divide-amber-400 rounded-2xl bg-neutral-400/30 p-4">
			{calendar.map((item) => (
				<div
					key={item.id}
					className="grid grid-cols-3 items-center py-5 text-xl font-semibold"
				>
					<div className="col-span-1 text-center text-red-900 text-2xl">
						<h3>{item.day}</h3>
						<span>{item.month}</span>
					</div>
					<p className="col-span-1 max-w-[400px] text-muted-foreground">
						{item.content}
					</p>
					<div className="col-span-1">
						{item.link && (
							<Link href={item.link}>
								<Files />
							</Link>
						)}
					</div>
				</div>
			))}
		</div>
	);
};

export { Calendar, type CalendarProps };
