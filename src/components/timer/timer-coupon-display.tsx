"use client";
import { memo } from "react";
import { Progressbar } from "../ui/progress-bar";
import { useCoupon } from "@/store/coupon-store";

interface TimerCouponDisplayProps {
	message?: string;
}

const TimerCouponDisplay = ({ message }: TimerCouponDisplayProps) => {
	const {
		timerTotalSeconds,
		timerMinutes,
		timerSeconds,
		isTimerRunning,
		timerMaxTime,
	} = useCoupon();

	if (!isTimerRunning) return null;

	return (
		<div>
			<Progressbar
				maxTime={timerMaxTime}
				totalSeconds={timerTotalSeconds}
			/>
			<span>
				{timerTotalSeconds !== 0 &&
					`Seu cupom expira em: ${String(timerMinutes).padStart(2, "0")}:${String(
						timerSeconds,
					).padStart(2, "0")}`}
				{timerTotalSeconds === 0 && "Cupom expirado!"}
			</span>
		</div>
	);
};

const TimerCoupon = memo(TimerCouponDisplay);

export { TimerCoupon };
