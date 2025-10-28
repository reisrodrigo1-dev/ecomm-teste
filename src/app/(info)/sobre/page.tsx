import { AboutCard } from "@/components/about/about-card";
import { PhotosModal } from "@/components/special/photos-modal";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { about } from "@/constants/sobre";
import Image from "next/image";

export const dynamic = "force-static";

export default function SobrePage() {
	const paragraphs = about.whois.text.split("\n");

	return (
		<div className="wrapper mb-20">
			<h1 className="text-center font-bold text-4xl text-accent-primary">
				Sobre a MeuCurso
			</h1>
			<div className="space-y-10">
				<section className="space-y-6">
					<h2 className="font-semibold text-3xl text-accent-primary underline">
						{about.whois.title}
					</h2>
					<div className="col gap-10">
						<div className="col center gap-20 lg:flex-row lg:items-start">
							<div className="col flex-1 gap-2">
								{paragraphs.map((paragraph, index) => (
									<p
										// biome-ignore lint/suspicious/noArrayIndexKey: Static data
										key={index}
										className="text-justify text-lg leading-relaxed"
									>
										{paragraph}
									</p>
								))}
							</div>
							<figure>
								<Image
									width={600}
									height={320}
									title="Sócios"
									alt="Sócios"
									src={"/socios.webp"}
								/>
							</figure>
						</div>
						<section className="col gap-10 object-cover sm:flex-row md:max-h-60">
							{about.photos.building.map((item) => (
								<AspectRatio
									ratio={16 / 9}
									key={item.id}
									className="relative max-h-60 cursor-pointer overflow-hidden rounded-2xl"
								>
									<PhotosModal {...item}>
										<Image
											alt={item.alt}
											title={item.alt}
											fill
											src={item.path}
										/>
									</PhotosModal>
								</AspectRatio>
							))}
						</section>
					</div>
				</section>
				<section className="space-y-6">
					<h2 className="font-semibold text-3xl text-accent-primary underline">
						{about.objective.title}
					</h2>
					<p className="max-w-200 text-justify text-lg leading-relaxed">
						{about.objective.text}
					</p>
				</section>
				<section className="col justify-evenly gap-20 border-y py-20 md:flex-row">
					{Object.values(about.slide).map((item, i) => (
						<AboutCard
							key={`${i}-${item.title}`}
							title={item.title}
							image={item.image}
							text={item.text}
						/>
					))}
				</section>
				<section className="col gap-5">
					<h2 className="font-semibold text-3xl text-accent-primary underline">
						{about.local.title}
					</h2>
					<p className="text-justify text-lg leading-relaxed">
						{about.local.text}
					</p>
					<div>
						<h3 className="font-bold">{about.local.address.street}</h3>
						<p>{about.local.address.description}</p>
					</div>

					<iframe
						src={about.local.address.mapUrl}
						width="600"
						height="450"
						className="w-full rounded-lg"
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						title="MeuCurso Map"
					/>
				</section>
			</div>
		</div>
	);
}
