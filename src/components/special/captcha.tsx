import { CAPTCHA_KEY } from "@/env";
import ReCAPTCHA from "react-google-recaptcha";

interface CaptchaProps {}

const Captcha = (props: CaptchaProps) => {
	return <ReCAPTCHA sitekey={CAPTCHA_KEY} />;
};

export { Captcha, type CaptchaProps };
