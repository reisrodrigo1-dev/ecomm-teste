import { Button } from "@/components/ui/button";
import Link from "next/link";

interface CourseCtaProps {
	title: string;
	description: string;
	button?: {
		title: string;
		link: string;
	};
	video: { title: string; url: string };
}

const CourseCta = ({ description, title, button, video }: CourseCtaProps) => {
	return (
		<div className="flex justify-between">
			<div className="col max-w-[600px] flex-1 justify-evenly">
				<div className="col gap-2">
					<h1 className="font-bold text-3xl">{title}</h1>
					<h2>{description}</h2>
				</div>
				{button && (
					<Button
						className="w-max bg-course-oab-primary hover:bg-course-oab-primary"
						asChild
					>
						<Link href={button.link}>{button.title}</Link>
					</Button>
				)}
			</div>
			<div className="max-w-[600px] flex-1">
				<iframe
					className="rounded-xl"
					style={{ aspectRatio: "16/9" }}
					title={video.title}
					src={video.url}
					width="100%"
					height="auto"
				/>
			</div>
		</div>
	);
};

export { CourseCta, type CourseCtaProps };
