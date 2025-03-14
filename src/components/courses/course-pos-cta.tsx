import { Typewriter } from "@/components/special/typewriter";
import { Button } from "@/components/ui/button";
import { buyButtonText } from "@/constants/products-data";
import Image from "next/image";
import Link from "next/link";

interface CoursePosCtaProps {}

const IMAGE_URL = "/courses/pos/cta.png";
const COURSE_URL =
	"/produto/pos/pos-graduacao-em-advocacia-na-pratica-primeiros-passos-2024";

const CoursePosCta = () => {
	return (
		<div className="contain justify-between">
			<div className="col gap-5 font-sora text-white">
				<h3 className="font-medium text-2xl">
					Pra você que está começando sua carreira
				</h3>
				<div className="col gap-2 font-bold text-5xl">
					<p>PÓS EM ATUAÇÃO</p>
					<Typewriter
						className="text-course-pos-exclusive-primary "
						words={["PRÁTICA", 5000, "", 300]}
					/>
					<span>NA ADVOCACIA</span>
				</div>

				<div className="flex w-full items-center gap-10 [&_*]:text-2xl [&_*]:text-white">
					<Button
						size={"lg"}
						className="buton bg-course-pos-exclusive-primary py-7 "
					>
						{buyButtonText}
					</Button>

					<Link
						className="font-semibold underline underline-offset-2 hover:brightness-90"
						href={COURSE_URL}
					>
						Saiba mais
					</Link>
				</div>
			</div>
			<picture className="relative aspect-square size-full max-w-[600px]">
				<Image
					fill
					alt="banner home da pos graduação"
					src={IMAGE_URL}
				/>
			</picture>
		</div>
	);
};

export { CoursePosCta, type CoursePosCtaProps };
