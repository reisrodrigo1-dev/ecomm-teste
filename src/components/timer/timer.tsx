"use client";
import { useTimer } from "react-timer-hook";
import { Progressbar } from "../ui/progress-bar";

interface TimerProps {
	maxTime: number;
	message?: string;
	callback?: VoidFunction;
}

const Timer = ({ callback, message, maxTime = 1 }: TimerProps) => {
	const expireAt = new Date(new Date().getTime() + maxTime * 60 * 1000);

	const { totalSeconds } = useTimer({
		expiryTimestamp: expireAt,
		autoStart: false,
		onExpire: callback,
	});

	if (!totalSeconds) return;

	return (
		<div>
			<Progressbar
				maxTime={maxTime}
				totalSeconds={totalSeconds}
			/>
			<span>{message}</span>
		</div>
	);
};

export { Timer };
