// @/components/exam/exam-alternatives.tsx
"use client";
import type { UseFormRegister } from "react-hook-form";
import type { ExamSchemaType } from "@/lib/validation/exam-validation";

export interface ExamAlternativesProps {
	letter: string;
	content: string;
	questionNumber: number;
	questionCode: string;
	register: UseFormRegister<ExamSchemaType>;
	onSelect?: () => void;
}

const ExamAlternatives = ({
	content,
	letter,
	questionCode,
	register,
	onSelect,
}: ExamAlternativesProps) => {
	const inputId = `${questionCode}-${letter}`;

	// Obter as props do register
	const registerProps = register(questionCode as keyof ExamSchemaType);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		registerProps.onChange(e);

		setTimeout(() => {
			onSelect?.();
		}, 100);
	};

	return (
		<label
			htmlFor={inputId}
			className="peer/alternative flex h-full max-h-75 w-full max-w-125 cursor-pointer items-baseline gap-5 rounded-md border border-neutral-300/60 p-5 pr-8 ring-2 ring-transparent hover:bg-emerald-100/50 has-checked:border-transparent has-checked:bg-emerald-200/50 has-checked:ring-emerald-300 dark:border-border dark:has-checked:bg-neutral-800/70 dark:has-checked:ring-neutral-400/10 dark:hover:bg-neutral-800/40"
		>
			<span className="font-bold text-sm">{letter}&#41;</span>
			<p className="text-justify">{content}</p>
			<input
				type="radio"
				className="sr-only"
				id={inputId}
				value={letter}
				{...registerProps}
				onChange={handleChange}
			/>
		</label>
	);
};

export { ExamAlternatives };
