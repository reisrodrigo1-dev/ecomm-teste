"use client";
import { TypeSelector } from "@/components/checkout/checkout-type-selector";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
	diagnosisSchema,
	type DiagnosisValidationType,
} from "@/lib/validation/diagnosis-validation";
import { getProfile } from "@/services/service-diagnosis";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const DiagnosisForm = () => {
	const form = useForm<DiagnosisValidationType>({
		resolver: zodResolver(diagnosisSchema),
		defaultValues: { manyTimesOAB: 0, timeNotCurrentlyStudying: 0 },
	});

	const difficultiesLength = form.watch("difficulties")?.length;
	const haveSelectedNotStudying = form.watch("currentlyStudying") === "false";
	const haveSelectedDoneOAB = form.watch("alreadyDoOAB") === "true";

	const submit = async (data: DiagnosisValidationType) => {
		const parsed = diagnosisSchema.parse(data);

		try {
			await getProfile(parsed);
		} catch {
			toast.error("deu erro aqui zé");
		}
	};

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit((e) => submit(e))}
				className="card col w-full max-w-120 gap-6 border border-neutral-200/70 px-10 py-5"
			>
				<h3 className="font-bold text-xl">Antes de começar o diagnóstico...</h3>
				<div className="col gap-10">
					<div className="col gap-2">
						<div className="col gap-2">
							<span className="font-semibold">Você já fez OAB?</span>
							<div className="col gap-2">
								<TypeSelector
									className="w-full"
									label="Sim"
									name="alreadyDoOAB"
									value="true"
									register={form.register}
								/>
								<TypeSelector
									className="w-full"
									label="Não, é minha primeira vez"
									name="alreadyDoOAB"
									value="false"
									register={form.register}
								/>
							</div>
						</div>
						{haveSelectedDoneOAB && (
							<label
								htmlFor="timeNotStudying"
								className="flex justify-between"
							>
								<span className="font-semibold">Quantas vezes já fez OAB?</span>
								<InputFormCustom
									id="timeNotStudying"
									type="number"
									className="max-w-25"
									min={0}
									max={99}
									control={form.control}
									{...form.register("manyTimesOAB", {
										setValueAs: (value) => {
											if (value === "" || value === null || value === undefined)
												return 0;

											// Converte para número
											const num = Number(value);
											return Number.isNaN(num) ? 0 : num;
										},
									})}
								/>
							</label>
						)}
					</div>
					<div className="col gap-3">
						<div className="col gap-2">
							<span className="font-semibold">
								Você está estudando atualmente?
							</span>
							<div className="flex justify-between gap-2">
								<TypeSelector
									className="w-full"
									label="Sim"
									name="currentlyStudying"
									value="true"
									register={form.register}
								/>
								<TypeSelector
									className="w-full"
									label="Não"
									name="currentlyStudying"
									value="false"
									register={form.register}
								/>
							</div>
						</div>
						{haveSelectedNotStudying && (
							<label
								htmlFor="timeNotStudying"
								className="flex justify-between gap-2"
							>
								<span className="font-semibold">
									Há quanto tempo está parado? (em meses)
								</span>
								<InputFormCustom
									{...form.register("timeNotCurrentlyStudying", {
										setValueAs: (value) => {
											if (value === "" || value === null || value === undefined)
												return 0;

											// Converte para número
											const num = Number(value);
											return Number.isNaN(num) ? 0 : num;
										},
									})}
									className="max-w-25"
									control={form.control}
									id="timeNotStudying"
									max={90}
									min={0}
									type="number"
								/>
							</label>
						)}
					</div>

					<div className="col gap-2">
						<span className="font-semibold">Já é formado?</span>
						<div className="flex justify-between gap-2">
							<TypeSelector
								className="w-full"
								label="Sim"
								name="alreadyGraduated"
								register={form.register}
								value="true"
							/>
							<TypeSelector
								className="w-full"
								label="Não"
								name="alreadyGraduated"
								register={form.register}
								value="false"
							/>
						</div>
					</div>

					<div className="col gap-2">
						<span className="font-semibold">
							Quais são suas maiores dificuldades?
						</span>
						<Textarea
							{...form.register("difficulties")}
							maxLength={200}
							valueLength={difficultiesLength}
						/>
					</div>
				</div>
				<Button
					type="submit"
					variant={"secondary"}
					className="gradient-diagnosis text-white"
				>
					Iniciar diagnostico
				</Button>
			</form>
		</Form>
	);
};

export { DiagnosisForm };
