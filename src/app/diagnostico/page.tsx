import { DiagnosisForm } from "@/components/diagnosis/diagnosis-form";

export default function DiagnosticoPage() {
	return (
		<div className="col min-h-screen w-full items-center pb-20">
			<section className="col gradient-diagnosis w-full items-center justify-between gap-10 py-10 font-poppins text-white">
				<h1 className="font-bold text-4xl shadow-2xl shadow-purple-900">Diagnóstico 2.0 TURBO ASPIRADO REBAIXADO CROMADO INGUAL DOS VELOZES E FURIOSOS 2 IGUAL TAVA EM 2002 VI MUITO CORSINHA BOLA COM ESSAS LABAREDAS</h1>
				<h2 className="text-center text-xl">
					Teste seus conhecimentos e receba um diagnóstico personalizado.
					<br />
					Inspirado na experiência MeuCurso.
				</h2>
			</section>
			<section className="wrapper center">
				<DiagnosisForm />
			</section>
		</div>
	);
}
