"use client";
import { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

interface EventButtonProps {
	type?: "normal" | "mobile";
}

const EventButton = ({ type = "normal" }: EventButtonProps) => {
	const { data } = useQuery({
		queryKey: ["get-event-banners"],
		queryFn: () => getBanners(BannerId.EVENT),
	});

	const banner = "https://campanhas.meucurso.com.br/button-event.png";

	if (!data || data.length <= 0) return;

	const url = data?.[0]?.URL;

	if (type === "normal" && url)
		return (
			<Link href={url}>
				<Image
					alt="icon"
					width={150}
					height={50}
					className="hidden max-h-12 max-w-37 rounded-lg border border-white/30 sm:block"
					src={data[0].BannerLargeURL ?? ""}
				/>
			</Link>
		);

	if (type === "mobile" && url)
		return (
			<Link
				href={url}
				className="fixed right-5 bottom-25 z-50 flex size-12 items-center justify-center rounded-full border border-white/30 sm:hidden" // ← added relative
			>
				<span className="absolute inset-0 animate-ping rounded-full bg-red-600 duration-2000 sm:hidden" />
				<Image
					alt="icon"
					width={60}
					height={60}
					className="relative z-10 rounded-full "
					src={data[0].BannerSmallURL ?? ""}
				/>
			</Link>
		);
};

export { EventButton, type EventButtonProps };
