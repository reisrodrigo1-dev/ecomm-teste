import { CAPTCHA_KEY } from "@/env";
import type { Ref } from "react";
import ReCAPTCHA from "react-google-recaptcha";

interface CaptchaProps {
	onChange?: (token: string | null) => void;
	handleExpired: VoidFunction;
	ref: Ref<ReCAPTCHA>;
}

const Captcha = ({ onChange, handleExpired, ref }: CaptchaProps) => {
	return (
		<div
			className="relative w-full"
			style={{ zIndex: 1 }}
		>
			<ReCAPTCHA
				sitekey={CAPTCHA_KEY}
				onChange={onChange}
				ref={ref}
				onExpired={handleExpired}
			/>
		</div>
	);
};

export { Captcha, type CaptchaProps };
