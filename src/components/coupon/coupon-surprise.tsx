import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Progressbar } from "@/components/ui/progress-bar";
import { useTimer } from "react-timer-hook";

interface CouponSurpriseProps {
	maxMin?: number;
}

const MILLISECONDS = 1000;
const PERCENTAGE = 100;
const MIN = 60;

const CouponSurprise = ({ maxMin = 5 }: CouponSurpriseProps) => {
	const seconds = maxMin * 60;
	const minutes = seconds * MILLISECONDS;

	const expireAt = new Date(new Date().getTime() + minutes);

	const { totalSeconds, isRunning } = useTimer({
		expiryTimestamp: expireAt,
		autoStart: true,
	});

	const percentage = Number(((totalSeconds / seconds) * PERCENTAGE).toFixed());

	return (
		<div className="col relative z-20 gap-5 overflow-hidden rounded border border-accent-primary">
			<Progress
				color="bg-accent-primary"
				value={percentage}
				className="z-10 h-1 rounded-none"
			/>
			<div className=" px-5 pb-5">
				<div>
					<p>
						Cupom Relâmpago: <strong>{"LOREM"}</strong>
					</p>
					<p>
						Você ganhou um <strong>DESCONTO ESPECIAL</strong>
						para finalizar seu pedido! ⚡ Corre que o tempo tá voando!
					</p>
					<p>
						Você tem apenas 5 minutos para usar o cupom <strong>MC3OFF</strong>{" "}
						e garantir desconto na sua compra.
					</p>
				</div>
				<div className="flex w-full justify-end gap-10">
					<Button className="bg-emerald-500">Aceitar</Button>
					<Button className="bg-accent-primary">Recusar</Button>
				</div>
			</div>
		</div>
	);
};

export { CouponSurprise, type CouponSurpriseProps };
