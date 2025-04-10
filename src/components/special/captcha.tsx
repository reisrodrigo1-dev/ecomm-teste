import { env } from "@/env";
import ReCAPTCHA from "react-google-recaptcha";

interface CaptchaProps {}

const Captcha = (props: CaptchaProps) => {
	return <ReCAPTCHA sitekey={env.CAPTCHA_KEY} />;
};

export { Captcha, type CaptchaProps };
