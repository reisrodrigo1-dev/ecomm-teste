"use client";

import useEmblaCarousel, {
	type UseEmblaCarouselType,
} from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Skeleton } from "./skeleton";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
	opts?: CarouselOptions;
	plugins?: CarouselPlugin;
	orientation?: "horizontal" | "vertical";
	setApi?: (api: CarouselApi) => void;
	autoplay?: boolean;
	autoplayInterval?: number;
};

type CarouselContextProps = {
	carouselRef: ReturnType<typeof useEmblaCarousel>[0];
	api: ReturnType<typeof useEmblaCarousel>[1];
	scrollPrev: () => void;
	scrollNext: () => void;
	canScrollPrev: boolean;
	canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
	const context = React.useContext(CarouselContext);

	if (!context) {
		throw new Error("useCarousel must be used within a <Carousel />");
	}

	return context;
}

const Carousel = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
	(
		{
			orientation = "horizontal",
			opts,
			setApi,
			plugins,
			className,
			children,
			autoplay = false,
			autoplayInterval = 3000,
			...props
		},
		ref,
	) => {
		const [carouselRef, api] = useEmblaCarousel(
			{
				...opts,
				axis: orientation === "horizontal" ? "x" : "y",
			},
			plugins,
		);
		const [canScrollPrev, setCanScrollPrev] = React.useState(false);
		const [canScrollNext, setCanScrollNext] = React.useState(false);

		const onSelect = React.useCallback((api: CarouselApi) => {
			if (!api) {
				return;
			}

			setCanScrollPrev(api.canScrollPrev());
			setCanScrollNext(api.canScrollNext());
		}, []);

		const scrollPrev = React.useCallback(() => {
			api?.scrollPrev();
		}, [api]);

		const scrollNext = React.useCallback(() => {
			api?.scrollNext();
		}, [api]);

		const handleKeyDown = React.useCallback(
			(event: React.KeyboardEvent<HTMLDivElement>) => {
				if (event.key === "ArrowLeft") {
					event.preventDefault();
					scrollPrev();
				} else if (event.key === "ArrowRight") {
					event.preventDefault();
					scrollNext();
				}
			},
			[scrollPrev, scrollNext],
		);

		React.useEffect(() => {
			if (!api || !setApi) {
				return;
			}

			setApi(api);
		}, [api, setApi]);

		React.useEffect(() => {
			if (!api) {
				return;
			}

			onSelect(api);
			api.on("reInit", onSelect);
			api.on("select", onSelect);

			return () => {
				api?.off("select", onSelect);
			};
		}, [api, onSelect]);

		React.useEffect(() => {
			if (!autoplay || !api) {
				return;
			}

			const intervalId = setInterval(() => {
				api.scrollNext();
				if (api.selectedScrollSnap() === api.scrollSnapList().length - 1) {
					api.scrollTo(0);
				}
			}, autoplayInterval); // Use the autoplayInterval prop

			return () => {
				clearInterval(intervalId);
			};
		}, [autoplay, api, autoplayInterval]);

		return (
			<CarouselContext.Provider
				value={{
					carouselRef,
					api: api,
					opts,
					orientation:
						orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
					scrollPrev,
					scrollNext,
					canScrollPrev,
					canScrollNext,
					autoplay,
					autoplayInterval,
				}}
			>
				<div
					ref={ref}
					onKeyDownCapture={handleKeyDown}
					className={cn("relative", className)}
					// biome-ignore lint/a11y/useSemanticElements: <explanation>
					role="region"
					aria-roledescription="carousel"
					{...props}
				>
					{children}
				</div>
			</CarouselContext.Provider>
		);
	},
);
Carousel.displayName = "Carousel";

const CarouselContent = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	const { carouselRef, orientation } = useCarousel();

	return (
		<div
			ref={carouselRef}
			className="h-full w-full overflow-hidden relative"
		>
			<div
				ref={ref}
				className={cn(
					"flex relative",
					orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
					className,
				)}
				{...props}
			/>
		</div>
	);
});
CarouselContent.displayName = "CarouselContent";

const CarouselItem = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	const { orientation } = useCarousel();

	return (
		<div
			ref={ref}
			role="group"
			aria-roledescription="slide"
			className={cn(
				"min-w-0 shrink-0 grow-0 basis-full relative z-30",
				orientation === "horizontal" ? "pl-4" : "pt-4",
				className,
			)}
			{...props}
		/>
	);
});
CarouselItem.displayName = "CarouselItem";

const CarouselPrevious = React.forwardRef<
	HTMLButtonElement,
	React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
	const { orientation, scrollPrev, canScrollPrev } = useCarousel();

	return (
		<Button
			ref={ref}
			variant={variant}
			size={size}
			className={cn(
				"absolute size-8 rounded-full md:size-10",
				orientation === "horizontal"
					? "-left-5 md:-left-12 -translate-y-1/2 top-1/2"
					: "-top-12 -translate-x-1/2 left-1/2 rotate-90",
				className,
			)}
			disabled={!canScrollPrev}
			onClick={scrollPrev}
			{...props}
		>
			<ArrowLeft className="text-accent-foreground" />
			<span className="sr-only">Previous slide</span>
		</Button>
	);
});
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<
	HTMLButtonElement,
	React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
	const { orientation, scrollNext, canScrollNext } = useCarousel();

	return (
		<Button
			ref={ref}
			variant={variant}
			size={size}
			className={cn(
				"absolute size-8 rounded-full md:size-10",
				orientation === "horizontal"
					? "-right-5 md:-right-12 -translate-y-1/2 top-1/2"
					: "-bottom-12 -translate-x-1/2 left-1/2 rotate-90",
				className,
			)}
			disabled={!canScrollNext}
			onClick={scrollNext}
			{...props}
		>
			<ArrowRight className="text-accent-foreground" />
			<span className="sr-only">Next slide</span>
		</Button>
	);
});
CarouselNext.displayName = "CarouselNext";

const CarouselFixedPrev = React.forwardRef<
	HTMLButtonElement,
	React.ComponentProps<typeof Button>
>(({ className, variant = "default", size = "icon", ...props }, _ref) => {
	const { canScrollPrev, scrollPrev } = useCarousel();

	return (
		<Button
			className={cn(
				"relative size-8 rounded-full md:size-14 [&__svg]:text-xl",
				className,
			)}
			type="button"
			variant={"outline"}
			disabled={!canScrollPrev}
			onClick={scrollPrev}
			{...props}
		>
			<CaretLeftIcon className="absolute" />
			<span className="sr-only">Previous slide</span>
		</Button>
	);
});

CarouselFixedPrev.displayName = "CarouselFixedPrev";

const CarouselFixedNext = React.forwardRef<
	HTMLButtonElement,
	React.ComponentProps<typeof Button>
>(({ className, variant = "default", size = "icon", ...props }, _ref) => {
	const { scrollNext, canScrollNext } = useCarousel();

	return (
		<Button
			variant={"outline"}
			disabled={!canScrollNext}
			onClick={scrollNext}
			className={cn(
				"relative size-8 rounded-full md:size-14 [&__svg]:text-xl",
				className,
			)}
			{...props}
		>
			<CaretRightIcon className="absolute" />
			<span className="sr-only">Previous slide</span>
		</Button>
	);
});

CarouselFixedNext.displayName = "CarouselFixedNext";

interface CarouselDotsButtonsProps
	extends React.HTMLAttributes<HTMLDivElement> {
	multiple?: boolean; // Optional prop for multiple selection mode
}

const CarouselDotsButtons = React.forwardRef<
	HTMLDivElement,
	CarouselDotsButtonsProps
>(({ className, multiple, ...props }, ref) => {
	const { api } = useCarousel();

	const [_updateState, setUpdateState] = React.useState(false);
	const toggleUpdateState = React.useCallback(() => {
		setUpdateState((prevState) => !prevState);
	}, []);

	React.useEffect(() => {
		if (api) {
			api.on("select", toggleUpdateState);
			api.on("reInit", toggleUpdateState);

			return () => {
				api.off("select", toggleUpdateState);
				api.off("reInit", toggleUpdateState);
			};
		}
	}, [api, toggleUpdateState]);

	const numberOfSlides = api?.scrollSnapList().length || 0;
	const currentSlide = api?.selectedScrollSnap() || 0;

	if (!numberOfSlides && multiple) {
		return <Skeleton className="h-9 w-full" />;
	}

	if (numberOfSlides > 1) {
		return (
			<div
				ref={ref}
				className={cn("flex w-full items-center justify-center", className)}
			>
				{Array.from({ length: numberOfSlides }, (_, i) => (
					<Button
						// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
						key={i}
						aria-label={`Go to slide ${i + 1}`}
						onClick={() => {
							api?.scrollTo(i);
							api?.plugins().autoplay.reset();
						}}
						className="px-2 md:px-4"
						variant={"ghost"}
					>
						<div
							className={cn(
								"relative z-0 mx-2 h-1.5 w-1.5 cursor-pointer rounded-full bg-neutral-400 p-0 transition-all md:mx-4",
								i === currentSlide && "w-5 sm:w-36",
							)}
						>
							{i === currentSlide && (
								<div className="relative left-0 z-10 h-1.5 w-5 animate-fill-slow rounded-full bg-foreground sm:w-36" />
							)}
						</div>
					</Button>
				))}
			</div>
		);
	}
});
CarouselDotsButtons.displayName = "CarouselDotsButtons";

export {
	type CarouselApi,
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselPrevious,
	CarouselNext,
	CarouselFixedNext,
	CarouselFixedPrev,
	CarouselDotsButtons,
};
