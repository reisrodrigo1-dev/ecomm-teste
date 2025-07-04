interface ExamAsideNavigationProps {
	currentQuestion: number;
	exame: { questionCode: number }[];
	goToQuestion: (index: number) => void;
	watchedValues: Record<string, "A" | "B" | "C" | "D">;
}

const ExamAsideNavigation = ({
	currentQuestion,
	exame,
	goToQuestion,
	watchedValues,
}: ExamAsideNavigationProps) => {
	return (
		<div className="-translate-y-1/2 fixed top-1/2 right-4 z-50 transform">
			<div className="md:col hidden gap-2 rounded-lg bg-white p-3 shadow-lg dark:bg-neutral-800">
				<div className="text-center font-bold text-gray-600 text-sm dark:text-gray-300">
					{currentQuestion + 1} / {exame.length}
				</div>

				<div className="grid grid-cols-5 gap-1">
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
								className={`rounded font-medium text-xs transition-all sm:size-6 2xl:size-8 ${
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
		</div>
	);
};

export { ExamAsideNavigation, type ExamAsideNavigationProps };
