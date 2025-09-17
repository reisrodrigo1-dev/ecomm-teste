import { BannerStripeForm } from "@/components/banner/banner-stripe-form";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { db } from "@/lib/utils";
import { PencilLineIcon } from "@phosphor-icons/react/dist/ssr";

const BannerStripeModal = async () => {
	const stripe = await db.stripe.findFirst();

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button className="absolute right-10 mt-2 size-8 rounded-full p-2">
					<PencilLineIcon />
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Insira uma nova tripa</DialogTitle>
				</DialogHeader>
				<BannerStripeForm {...stripe} />
				<DialogFooter>
					<Button form="stripe-banner-modal">Salvar</Button>
					<DialogClose asChild>
						<Button
							variant={"outline"}
							className="font-semibold"
						>
							Fechar
						</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export { BannerStripeModal };
