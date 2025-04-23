"use client";
import { forwardRef, memo, useImperativeHandle } from "react";
import { useTimer } from "react-timer-hook";
import { Progressbar } from "../ui/progress-bar";

interface TimerCouponProps {
	maxTime: number;
	message?: string;
	callback?: VoidFunction;
}

// Define the ref type
interface TimerCouponRef {
	start: () => void;
	restart: () => void;
}

const TimerCouponComponent = forwardRef<TimerCouponRef, TimerCouponProps>(
	({ callback, maxTime = 1 }, ref) => {
		const expireAt = new Date(new Date().getTime() + maxTime * 60 * 1000);

		const { totalSeconds, start, minutes, seconds, restart, isRunning } =
			useTimer({
				expiryTimestamp: expireAt,
				autoStart: false,
				onExpire: callback,
			});

		// Expose the methods via ref
		useImperativeHandle(ref, () => ({
			start,
			restart: () =>
				restart(new Date(new Date().getTime() + maxTime * 60 * 1000)),
		}));

		if (!isRunning) return null;

		return (
			<div>
				<Progressbar
					maxTime={maxTime}
					totalSeconds={totalSeconds}
				/>
				<span>
					{totalSeconds !== 0 &&
						`Seu cupom expira em: ${String(minutes).padStart(2, "0")}:${String(
							seconds,
						).padStart(2, "0")}`}
					{totalSeconds === 0 && "Cupom expirado!"}
				</span>
			</div>
		);
	},
);

TimerCouponComponent.displayName = "TimerCoupon";

const TimerCoupon = memo(TimerCouponComponent);

export { TimerCoupon, type TimerCouponRef };
