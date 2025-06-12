import { useCart } from "@/store/cart-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CouponStore {
  // Estados existentes
  couponName: string;
  isPixSelected: boolean;
  pixDiscountPercentage: number;
  DiscountAmount: number;

  // Estados do timer
  timerTotalSeconds: number;
  timerMinutes: number;
  timerSeconds: number;
  isTimerRunning: boolean;
  timerMaxTime: number;
  timerIntervalId: NodeJS.Timeout | null;

  // Actions existentes
  handlePixDiscount: () => void;
  resetCoupon: () => void;
  setCoupon: (params: {
    DiscountAmount: number;
    couponName: string;
  }) => Promise<void>;

  // Actions do timer
  startTimer: (maxTimeMinutes: number, onExpire?: () => void) => void;
  pauseTimer: () => void;
  restartTimer: (maxTimeMinutes: number, onExpire?: () => void) => void;
  resetTimer: () => void;
}

const useCoupon = create<CouponStore>()(
  persist(
    (set, get) => ({
      // Estados existentes
      couponName: "",
      isPixSelected: false,
      pixDiscountPercentage: 3,
      DiscountAmount: 0,

      // Estados do timer
      timerTotalSeconds: 0,
      timerMinutes: 0,
      timerSeconds: 0,
      isTimerRunning: false,
      timerMaxTime: 0,
      timerIntervalId: null,

      // Actions existentes
      handlePixDiscount: () => {
        set({ isPixSelected: !get().isPixSelected });
        useCart.getState().updateSubtotal();
      },

      resetCoupon: () => {
        const { resetTimer } = get();
        resetTimer(); // Para e reseta o timer também
        set({ DiscountAmount: 0, couponName: "" });
        useCart.getState().updateSubtotal();
      },

      setCoupon: async ({ DiscountAmount, couponName }) => {
        set({ DiscountAmount, couponName });
        useCart.getState().updateSubtotal();
      },

      // Actions do timer
      startTimer: (maxTimeMinutes: number, onExpire?: () => void) => {
        const { timerIntervalId } = get();

        // Limpa timer anterior se existir
        if (timerIntervalId) {
          clearInterval(timerIntervalId);
        }

        const totalSeconds = maxTimeMinutes * 60;
        let remainingSeconds = totalSeconds;

        const newIntervalId = setInterval(() => {
          remainingSeconds--;

          const minutes = Math.floor(remainingSeconds / 60);
          const seconds = remainingSeconds % 60;

          set({
            timerTotalSeconds: remainingSeconds,
            timerMinutes: minutes,
            timerSeconds: seconds,
          });

          if (remainingSeconds <= 0) {
            clearInterval(newIntervalId);
            set({
              isTimerRunning: false,
              timerIntervalId: null,
              timerTotalSeconds: 0,
              timerMinutes: 0,
              timerSeconds: 0,
            });

            // Chama callback de expiração (pode resetar cupom automaticamente)
            onExpire?.();
          }
        }, 1000);

        set({
          timerTotalSeconds: totalSeconds,
          timerMinutes: Math.floor(totalSeconds / 60),
          timerSeconds: totalSeconds % 60,
          isTimerRunning: true,
          timerMaxTime: maxTimeMinutes,
          timerIntervalId: newIntervalId,
        });
      },

      pauseTimer: () => {
        const { timerIntervalId } = get();
        if (timerIntervalId) {
          clearInterval(timerIntervalId);
          set({ isTimerRunning: false, timerIntervalId: null });
        }
      },

      restartTimer: (maxTimeMinutes: number, onExpire?: () => void) => {
        const { resetTimer, startTimer } = get();
        resetTimer();
        startTimer(maxTimeMinutes, onExpire);
      },

      resetTimer: () => {
        const { timerIntervalId } = get();
        if (timerIntervalId) {
          clearInterval(timerIntervalId);
        }
        set({
          timerTotalSeconds: 0,
          timerMinutes: 0,
          timerSeconds: 0,
          isTimerRunning: false,
          timerMaxTime: 0,
          timerIntervalId: null,
        });
      },
    }),
    {
      name: "coupon-storage",
      partialize: (state) => ({
        couponName: state.couponName,
        // Não persiste o timer - sempre recomeça quando recarrega
      }),
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

export { useCoupon };
