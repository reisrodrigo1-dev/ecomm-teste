import { Button } from "@/components/ui/button";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import { CaretRight, GraduationCap } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

interface links {
	id: number;
	title: string;
	link: string;
	items?: {
		id: number;
		title: string;
		link: string;
	}[];
}

const SubheaderNavigation = () => {
	const links: links[] = [
		{
			id: 1,
			link: "https://google.com",
			title: "Project 1",
			items: [
				{
					id: 1,
					link: "https://google.com",
					title: "item 1 from project 1",
				},
				{
					id: 2,
					link: "https://google.com",
					title: "item 2 from project 1",
				},
			],
		},
		{
			id: 2,
			link: "https://google.com",
			title: "Project 2",
		},
		{
			id: 3,
			link: "https://google.com",
			title: "Project 3",
		},
		{
			id: 4,
			link: "https://google.com",
			title: "Project 4",
		},
	];

	return (
		<div className="group">
			<HoverCard
				openDelay={1}
				closeDelay={100}
			>
				<HoverCardTrigger asChild>
					<Button
						variant={"outline"}
						className="flex w-max items-center border border-foreground rounded-sm"
					>
						<div className="flex items-center gap-2">
							<GraduationCap size={24} />
							Projects
						</div>
						<CaretRight
							size={18}
							className="transition-transform duration-200 group-hover:rotate-90"
						/>
					</Button>
				</HoverCardTrigger>
				<HoverCardContent
					align="start"
					className="group-[navigation] flex w-full cursor-pointer flex-col whitespace-nowrap text-nowrap"
				>
					{links.map((item) => (
						<div
							className="flex w-full justify-between"
							key={item.id}
						>
							<HoverCard openDelay={1}>
								<HoverCardTrigger asChild>
									<Button
										className="flex w-full items-center justify-between "
										variant={"ghost"}
									>
										{item.title}
										<CaretRight />
									</Button>
								</HoverCardTrigger>
								<HoverCardContent
									side="left"
									sideOffset={18}
									align="start"
									className="flex flex-col p-0 w-max justify-center"
								>
									{item.items?.map((product) => (
										<Button
											variant={"ghost"}
											key={product.id}
										>
											<Link href={product.link}>{product.title}</Link>
										</Button>
									))}
								</HoverCardContent>
							</HoverCard>
						</div>
					))}
				</HoverCardContent>
			</HoverCard>
		</div>
	);
};

export { SubheaderNavigation };
