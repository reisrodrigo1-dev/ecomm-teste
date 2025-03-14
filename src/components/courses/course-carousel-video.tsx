import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { Play, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

interface CourseCarouselVideoProps {
	videos: { id: number; img: string; link: string }[];
	title?: string;
}

const CourseCarouselVideo = ({
	videos,
	title = "Por onde começar a preparação...",
}: CourseCarouselVideoProps) => {
	return (
		<div className="col items-center gap-10">
			<h3 className="font-bold text-4xl text-muted-foreground">{title}</h3>
			<Carousel className="w-full max-w-[1250px]">
				<CarouselContent>
					{videos.map((item) => (
						<CarouselItem
							key={item.id}
							className="group w-[378px] basis-1/3"
						>
							<Link
								target="_blank"
								href={item.link}
							>
								<div className="absolute top-0 right-0 bottom-0 left-0 z-20 mx-auto my-auto flex size-max rounded-2xl px-4 py-2 group-hover:brightness-75">
									<YoutubeLogo
										size={70}
										weight="fill"
										className="z-10 text-red-600"
									/>
									<span className="absolute top-0 right-0 bottom-0 left-0 mx-auto my-auto size-8 bg-white" />
								</div>
								<AspectRatio ratio={16 / 9}>
									<Image
										className="overflow-hidden rounded-xl"
										alt="oab-video"
										fill
										src={item.img}
									/>
								</AspectRatio>
							</Link>
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselNext />
				<CarouselPrevious />
			</Carousel>
		</div>
	);
};

export { CourseCarouselVideo, type CourseCarouselVideoProps };
