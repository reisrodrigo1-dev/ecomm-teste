"use client";
import { ExamCard } from "@/components/exam/exam-card";
import { Button } from "@/components/ui/button";
import exame from "@/constants/exams/simulado.json";
import {
	examSchema,
	type ExamSchemaType,
} from "@/lib/validation/exam-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ExamAsideNavigation } from "@/components/exam/exam-aside-navigation";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { submitExam } from "@/services/service-exam";
import { toast } from "sonner";

const ExamForm = () => {
	const [currentQuestion, setCurrentQuestion] = useState(0);
	const [myData, setMyData] = useState<any>("");
	const {
		handleSubmit,
		formState: { errors, isSubmitting },
		register,
		watch,
	} = useForm<ExamSchemaType>({
		resolver: zodResolver(examSchema),
		defaultValues: {
			"34884": "A",
			"41471": "B",
			"45704": "B",
			"45726": "A",
			"47468": "A",
			"47486": "A",
			"48340": "C",
			"48342": "A",
			"48371": "A",
			"48385": "A",
			"48389": "A",
			"48391": "A",
			"48395": "A",
			"48396": "A",
			"48398": "A",
			"48399": "A",
			"48400": "A",
			"48404": "A",
			"48410": "A",
			"48415": "A",
			"48418": "A",
			"50715": "A",
			"50717": "A",
			"50724": "A",
			"50727": "A",
			"50737": "A",
			"50739": "A",
			"50742": "A",
			"50743": "A",
			"50749": "A",
			"50754": "A",
			"50759": "A",
			"50765": "A",
			"50772": "A",
			"50778": "A",
			"50780": "A",
			"50791": "A",
			"50794": "A",
			"50795": "A",
			"53890": "A",
			"53896": "A",
			"53897": "A",
			"53900": "A",
			"53903": "A",
			"53905": "A",
			"53917": "A",
			"53921": "A",
			"53923": "A",
			"53926": "A",
			"53929": "A",
			"53930": "A",
			"53936": "A",
			"53938": "A",
			"53940": "A",
			"53942": "A",
			"53945": "A",
			"53952": "A",
			"53953": "A",
			"53960": "A",
			"53964": "A",
			"53965": "A",
			"53968": "A",
		},
	});

	const onSubmit = async (data: ExamSchemaType) => {
		try {
			const res = await submitExam(data);
			setMyData(res);
		} catch (e) {
			toast.error("teste");
		}
	};

	const watchedValues = watch();

	const answeredCount = Object.keys(watchedValues).filter(
		(key) => watchedValues[key] !== undefined && watchedValues[key] !== null,
	).length;

	const scrollToQuestion = useCallback((index: number) => {
		const questionElement = document.getElementById(
			`question-${exame[index].id}`,
		);
		if (questionElement) {
			questionElement.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}
	}, []);

	const goToNext = () => {
		if (currentQuestion < exame.length - 1) {
			const nextIndex = currentQuestion + 1;
			setCurrentQuestion(nextIndex);
			scrollToQuestion(nextIndex);
		}
	};

	const goToPrevious = () => {
		if (currentQuestion > 0) {
			const prevIndex = currentQuestion - 1;
			setCurrentQuestion(prevIndex);
			scrollToQuestion(prevIndex);
		}
	};

	const goToQuestion = (index: number) => {
		setCurrentQuestion(index);
		scrollToQuestion(index);
	};

	return (
		<div className="relative">
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation> */}
			{myData && <div dangerouslySetInnerHTML={{ __html: myData.diagnosis }} />}
			{!myData && (
				<>
					<form
						id="exam-form"
						onSubmit={handleSubmit(onSubmit)}
						className="col relative gap-10 pb-10"
					>
						{exame.map((item, index) => (
							<ExamCard
								key={item.id}
								alternatives={item.alternatives}
								questionCode={item.questionCode.toString()}
								question={item.question}
								questionNumber={index + 1}
								register={register}
								error={errors[item.questionCode.toString()]?.message}
								onAnswerSelect={goToNext}
							/>
						))}

						{answeredCount !== exame.length && (
							<div className="col center md:hidden">
								<p className="font-bold font-poppins">
									Questões {answeredCount}/{exame.length} respondidas
								</p>
								<div className="grid grid-cols-10 gap-1">
									{exame.map((_, index) => {
										const isAnswered =
											watchedValues[exame[index].questionCode.toString()];
										const isCurrent = index === currentQuestion;

										return (
											<button
												// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
												key={index}
												type="button"
												onClick={() => goToQuestion(index)}
												className={`size-8 rounded font-medium text-xs transition-all ${
													isCurrent
														? "bg-blue-500 text-white"
														: isAnswered
															? "bg-green-500 text-white"
															: "bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300"
												}`}
											>
												{index + 1}
											</button>
										);
									})}
								</div>
							</div>
						)}

						{answeredCount === exame.length && (
							<Button
								type="submit"
								disabled={isSubmitting}
								className="mt-5 flex items-center gap-2 bg-green-600 hover:bg-green-700 md:hidden"
							>
								{isSubmitting ? "Enviando..." : "Concluir Prova"}
							</Button>
						)}

						<Button
							type="submit"
							disabled={isSubmitting}
							className="flex items-center gap-2 rounded-full bg-green-600 hover:bg-green-700"
						>
							{isSubmitting ? "Enviando..." : "Concluir Prova"}
							{errors.root?.message && (
								<span className="text-red-500 text-sm">
									{errors.root.message}
								</span>
							)}
						</Button>
					</form>
					<ExamAsideNavigation
						currentQuestion={currentQuestion}
						exame={exame}
						goToQuestion={goToQuestion}
						watchedValues={watchedValues}
					/>
					<div className="-translate-x-1/2 fixed bottom-4 left-1/2 z-50 hidden transform md:flex">
						<div className="flex items-center gap-4 rounded-full border border-border/60 bg-white-200/40 p-4 shadow-lg backdrop-blur-sm dark:bg-neutral-950">
							<Button
								type="button"
								variant="outline"
								onClick={goToPrevious}
								disabled={currentQuestion === 0}
								className="flex items-center gap-2 rounded-full"
							>
								<ChevronLeft className="size-4" />
								Anterior
							</Button>

							<div className="flex items-center gap-2 font-bold text-sm">
								<CheckCircleIcon
									weight="bold"
									className="text-2xl text-green-500"
								/>
								{answeredCount}/{exame.length} respondidas
							</div>

							{answeredCount !== exame.length && (
								<Button
									type="button"
									variant="outline"
									onClick={goToNext}
									className="flex items-center gap-2 rounded-full"
								>
									Próxima
									<ChevronRight className="size-4" />
								</Button>
							)}

							{answeredCount === exame.length && (
								<Button
									type="submit"
									form="exam-form"
									disabled={isSubmitting}
									className="flex items-center gap-2 rounded-full bg-green-600 hover:bg-green-700"
								>
									{isSubmitting ? "Enviando..." : "Concluir Prova"}
								</Button>
							)}
						</div>
					</div>
				</>
			)}
		</div>
	);
};

export { ExamForm };
