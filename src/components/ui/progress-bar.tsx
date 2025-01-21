import { Progress } from "../ui/progress";

interface ProgressbarProps {
	maxTime: number;
	totalSeconds: number;
}
const Progressbar = ({ maxTime = 1, totalSeconds }: ProgressbarProps) => {
	const progress = (totalSeconds / (maxTime * 60)) * 100;

	return (
		<Progress
			value={progress}
			className="h-1 [&_*]:bg-accent-primary"
			max={100}
		/>
	);
};

export { Progressbar };
