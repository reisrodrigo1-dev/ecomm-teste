"use client";
import { cn } from "@/lib/utils";
import { TypeAnimation } from "react-type-animation";

type Words = string | number;

interface TypewriterProps {
	className?: string;
	speed?: number;
	words: Words[];
}

const Typewriter = ({ words, className }: TypewriterProps) => {
	return (
		<TypeAnimation
			className={cn("", className)}
			sequence={words}
			speed={10}
			repeat={Number.POSITIVE_INFINITY}
		/>
	);
};

export { Typewriter, type TypewriterProps };
