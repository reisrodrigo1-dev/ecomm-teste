// @/components/exam/exam-card.tsx
import { ExamAlternatives } from "@/components/exam/exam-alternatives";
import type { UseFormRegister } from "react-hook-form";
import type { ExamSchemaType } from "@/lib/validation/exam-validation";

type Alternatives = {
	letter: string;
	content: string;
};

interface ExamCardProps {
	questionCode: string | number;
	question: string;
	alternatives: Alternatives[];
	register: UseFormRegister<ExamSchemaType>;
	error?: string;
	questionNumber: number;
	onAnswerSelect?: () => void;
}

const ExamCard = ({
	questionCode,
	question,
	alternatives,
	register,
	error,
	questionNumber,
	onAnswerSelect,
}: ExamCardProps) => {
	return (
		<div
			id={`question-${questionCode}`}
			className="center flex md:h-screen"
		>
			<section className="col w-full max-w-170 gap-10 rounded-lg border border-neutral-300/70 p-5 font-poppins xl:max-w-240 dark:border-border dark:bg-muted/20">
				<div className="col gap-5">
					<h4 className="font-bold text-blue-800 text-lg dark:text-sky-400">
						Questão {questionNumber}:
					</h4>
					<p className="whitespace-pre-line p-5 text-justify text-base ">
						{question}
					</p>
				</div>

				<div className="grid grid-cols-1 gap-3 self-center md:grid-cols-2">
					{alternatives.map((item) => (
						<ExamAlternatives
							questionCode={questionCode.toString()}
							questionNumber={questionNumber}
							key={`${questionCode}-${item.letter}`}
							content={item.content}
							letter={item.letter}
							register={register}
							onSelect={onAnswerSelect}
						/>
					))}
				</div>

				{error && <p className="font-medium text-red-500 text-sm">{error}</p>}
			</section>
		</div>
	);
};

export { ExamCard, type ExamCardProps };
