import {
    HelpAccordion,
    HelpAccordionItem,
} from "@/components/help/help-accordion";
import { HelpCard } from "@/components/help/help-card";
import { Separator } from "@/components/ui/separator";
import { address, attendants, contacts, faqArray } from "@/constants/help-data";
import { Envelope, Phone, Voicemail } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Head from "next/head";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Central de Ajuda",
    description: "Central de ajuda MeuCurso, encontre tudo o que precisa aqui!",
};

export default function CentralDeAjudaPage() {
    return (
        <div className="col">
            <div className="col items-center justify-center gap-10 px-4 py-20 transition-all duration-300">
                <div className="col gap-3 text-center md:w-max">
                    <h1 className="font-bold text-3xl text-accent-primary">
                        Central de Ajuda
                        <Separator />
                    </h1>
                    <div>
                        <h2>Seja bem-vindo a nossa central de ajuda!</h2>
                        <h3>
                            Aqui você encontra nossos canais de comunicação, como telefone,
                            e-mail e endereço.
                        </h3>
                        <h4>
                            Além de acessar as principais perguntas e respostas sobre os
                            nossos serviços!
                        </h4>
                    </div>
                </div>
                <div className="col gap-10 md:flex-row">
                    <HelpCard title="Contato">
                        <div className="col gap-3 [&_a]:flex [&_a]:items-center [&_a]:gap-2 [&_a]:underline [&_svg]:text-accent-primary">
                            <Link
                                target="_blank"
                                href={`mailto:${contacts.ouvidoria}`}
                            >
                                <Voicemail
                                    weight="light"
                                    size={24}
                                />
                                {""}
                                {contacts.ouvidoria}
                            </Link>
                            <Link
                                target="_blank"
                                href={`mailto:${contacts.email}`}
                            >
                                <Envelope
                                    weight="light"
                                    size={24}
                                />{" "}
                                {contacts.email}
                            </Link>
                            <Link
                                target="_blank"
                                href={`tel:${contacts.tel.value}`}
                            >
                                <Phone
                                    weight="light"
                                    size={24}
                                />
                                {contacts.tel.displayed}
                            </Link>
                        </div>
                    </HelpCard>
                    <HelpCard title="Atendimento Presencial">
                        <p>{attendants.presencial.dia_util}</p>
                        <p>{attendants.presencial.other}</p>
                        <p>Domingo: Não há funcionamento</p>
                    </HelpCard>
                    <HelpCard title="Atendimento Online">
                        <p>{attendants.online.dia_util}</p>
                        <p>{attendants.online.other}</p>
                        <p>Domingo: Não há funcionamento</p>
                    </HelpCard>
                    <HelpCard title="Loja">
                        <p>Unidade São Paulo</p>
                        <Link
                            className="underline"
                            href={address.mapLink}
                            target="_blank"
                        >
                            Rua Luis Coelho, 340 - São Paulo
                        </Link>
                    </HelpCard>
                </div>
            </div>
            <Separator />
            <div className="col items-center justify-center gap-10 px-4 py-20 text-center ">
                <h2 className="font-bold text-3xl text-accent-primary">
                    FAQ
                    <Separator />
                </h2>
                <div>
                    <div className="w-[300px] rounded-lg bg-neutral-500/10 px-4 md:w-[850px] dark:bg-neutral-700/20">
                        <HelpAccordion>
                            {faqArray.map((item) => (
                                <HelpAccordionItem
                                    key={item.id}
                                    id={item.id}
                                    title={item.title}
                                >
                                    {item.content}
                                </HelpAccordionItem>
                            ))}
                        </HelpAccordion>
                    </div>
                </div>
            </div>
        </div>
    );
}
