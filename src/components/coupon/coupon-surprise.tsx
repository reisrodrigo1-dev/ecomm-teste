import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { couponService } from "@/services/service-coupon";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useMutation } from "@tanstack/react-query";
import { useTimer } from "react-timer-hook";
import { toast } from "sonner";

interface CouponSurpriseProps {
	maxMin?: number;
}

const MILLISECONDS = 1000;
const PERCENTAGE = 100;
const couponName = "MC3OFF";

const CouponSurprise = ({ maxMin = 5 }: CouponSurpriseProps) => {
	const { setCoupon, startTimer: startSharedTimer } = useCoupon();
	const { orderId } = useCart();
	const seconds = maxMin * 60;
	const minutes = seconds * MILLISECONDS;

	const { mutateAsync: setCouponMutation } = useMutation({
		mutationKey: ["set-coupon"],
		mutationFn: async () => {
			const discount = await couponService({
				orderId: orderId ?? 0,
				coupon: couponName,
			});
			setCoupon({ DiscountAmount: discount, couponName });
		},
		onSuccess: () => toast.success("Cupom aplicado!"),
		onError: () => toast.error("Cupom indisponível"),
	});

	const expireAt = new Date(new Date().getTime() + minutes);
	const { totalSeconds, isRunning, pause } = useTimer({
		expiryTimestamp: expireAt,
		autoStart: true,
	});

	const percentage = Number(((totalSeconds / seconds) * PERCENTAGE).toFixed());

	const handleAddCoupon = async () => {
		await setCouponMutation();
		// Inicia o timer compartilhado (1 minuto para usar o cupom)
		startSharedTimer(1);
		pause(); // Para este timer específico do popup
	};

	return (
		<div
			className={cn(
				"col -left-250 fixed bottom-100 z-20 max-w-150 gap-5 overflow-hidden rounded border border-accent-primary bg-background transition-all duration-550",
				isRunning && percentage < 100 && "left-10",
			)}
		>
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
					<Button
						onClick={handleAddCoupon}
						className="bg-emerald-500"
					>
						Aceitar
					</Button>
					<Button
						onClick={pause}
						className="bg-accent-primary"
					>
						Recusar
					</Button>
				</div>
			</div>
		</div>
	);
};

export { CouponSurprise, type CouponSurpriseProps };
