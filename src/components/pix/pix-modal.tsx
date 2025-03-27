"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCart } from "@/store/cart-store";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface PixModalProps {
  open: boolean;
  handleOpen: () => void;
  info?: {
    OrderId: OpenPixResponse["OrderId"];
    PaymentLink: OpenPixResponse["PaymentLink"];
    QrCodeImage: OpenPixResponse["QrCodeImage"];
    ExpiresDate: OpenPixResponse["ExpiresDate"];
  };
}

const PixModal = ({ info, open, handleOpen }: PixModalProps) => {
  const { push } = useRouter();
  const { resetCart } = useCart();

  if (info) {
    const { ExpiresDate, OrderId, PaymentLink, QrCodeImage } = info;
    const date = new Date(ExpiresDate).toLocaleString("pt-Br");

    const handleOpenModal = () => {
      if (open) {
        handleOpen();
        resetCart();
        push("/");
        return;
      }
      handleOpen();
    };

    return (
      <Dialog onOpenChange={handleOpenModal} open={open}>
        <DialogContent className="col items-center justify-center">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-center gap-5">
              <CheckCircle weight="fill" color="green" size={32} />
              <p>Compra finalizada com sucesso!</p>
            </DialogTitle>
            <DialogDescription className="flex justify-center gap-5">
              Número do pedido:
              <strong>#{OrderId}</strong>
            </DialogDescription>
          </DialogHeader>
          <div className="flex h-full w-full items-center justify-center">
            <picture className="relative aspect-square w-full max-w-[350px]">
              <Image
                alt={`Pedido - ${OrderId}`}
                fill
                priority
                src={QrCodeImage}
                className="object-fill"
              />
            </picture>
          </div>
          <div className="col items-center justify-center">
            <h3>Link para o pagamento:</h3>
            <Link
              className="text-center text-sky-400 underline"
              href={PaymentLink}
            >
              {PaymentLink}
            </Link>
          </div>
          <DialogFooter className="col gap-5 sm:flex-col">
            <h3 className="text-center font-semibold">
              Informações adicionais:
            </h3>
            <ol className="col gap-2 text-justify font-light">
              <li>
                - Você possui o prazo de 1 hora para o pagamento. Ao passar
                deste prazo, o código é expirado.
              </li>
              <li>
                - Caso perca o código ou QRCODE, clique aqui e veja suas compras
                recentes
              </li>
            </ol>
            <p className="text-center font-thin text-xs">expira em {date}</p>
            <Link href={"/"}>Voltar para a tela inicial</Link>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
};

export { PixModal, type PixModalProps };
