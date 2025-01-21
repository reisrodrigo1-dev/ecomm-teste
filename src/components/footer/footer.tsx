import Image from "next/image";
import Link from "next/link";

const Footer = () => {
	const sobre = [
		{ title: "Sobre o MeuCurso", link: "/" },
		{ title: "/Professor", link: "/Professor" },
		{ title: "Embaixadores", link: "/Ambassors" },
		{ title: "Parceiros", link: "/" },
		{ title: "Trabalhe Conosco", link: "/" },
		{ title: "Depoimentos", link: "/" },
		{ title: "Livraria", link: "/" },
		{ title: "Canal no Youtube", link: "/" },
		{ title: "Blog", link: "/" },
	];

	const contato = [
		"Endereço: Rua Luis Coelho, 340",
		"E-mail: contato@meucurso.com.br",
		"Telefone: (11) 4200-4460",
	];

	return (
		<footer className="col justify-center gap-36 bg-[#222935] p-20 text-white md:flex-row">
			<section className="col items-center">
				<Link href={"/"}>
					<Image
						src={
							"https://meucurso.com.br/assets/images/logo_meucurso_branco%20(1).png"
						}
						alt="Logo MeuCurso"
						width={135}
						height={60}
					/>
				</Link>
				<p>MEU CURSO INTELIGENCIA E TECNOLOGIA EDUCACIONAL LTDA</p>
				<p>CNPJ: 30.976.221/0001-60</p>
			</section>
			<section className="col items-center gap-4">
				<h2 className="font-bold text-2xl">Sobre</h2>
				<li className="list-none">
					{sobre.map((item, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
						<ul key={i}>
							<Link href={item.link}>{item.title}</Link>
						</ul>
					))}
				</li>
			</section>
			<section>
				<h2 className="font-bold text-2xl">Contato</h2>
			</section>
		</footer>
	);
};

export { Footer };
