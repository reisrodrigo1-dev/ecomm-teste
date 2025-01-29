import { Separator } from "@/components/ui/separator";

export default function CentralDeAjudaPage() {
    return <div className="col items-center justify-center py-20">
        <div className="col w-max">
            <h1 className="text-center font-bold text-3xl text-accent-primary">
                Central de Ajuda
            </h1>
            <Separator />
        </div>
        <h3 >
            Seja bem-vindo a nossa central de ajuda!
        </h3>
        <h4>

            Aqui você encontra nossos canais de comunicação, como telefone, e-mail e endereço. Além de acessar as principais perguntas e respostas sobre os nossos serviços!
        </h4>
    </div>
}