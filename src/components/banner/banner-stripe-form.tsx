"use client";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
	stripeValidation,
	type StripeValidation,
} from "@/lib/validation/stripe-validation";
import { insertStripe } from "@/services/service-insert-stripe";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface BannerStripeFormProps {
	image?: string;
	link?: string;
	campaingName?: string;
}

const BannerStripeForm = ({
	image,
	link,
	campaingName,
}: BannerStripeFormProps) => {
	const form = useForm<StripeValidation>({
		resolver: zodResolver(stripeValidation),
		defaultValues: { campaingName: "", image: "", link: "" },
	});

	const submit = async (data: StripeValidation) => {
		try {
			await insertStripe(data);
			toast.success("Tripa adicionada com sucesso!");
		} catch (e) {
			if (e instanceof Error)
				return toast.error(`Ocorreu um erro: ${e.message}`);
		}
	};

	return (
		<Form {...form}>
			<form
				className="col gap-5"
				id="stripe-banner-modal"
				onSubmit={form.handleSubmit(submit)}
			>
				<FormField
					control={form.control}
					name="image"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="font-light text-lg">
								Url da Imagem
							</FormLabel>
							<FormControl>
								<Input
									className="placeholder:font-extralight placeholder:text-neutral-400/70"
									autoComplete="off"
									placeholder={image ?? "https://example.com/img.png"}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="link"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="font-light text-lg">
								Link de redirecionamento
							</FormLabel>
							<FormControl>
								<Input
									autoComplete="off"
									className="placeholder:font-extralight placeholder:text-neutral-400/70"
									placeholder={link ?? "https://example.com/campanha-1"}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="campaingName"
					render={({ field }) => (
						<FormItem>
							<FormLabel className="font-light text-lg">
								Nome da campanha
							</FormLabel>
							<FormControl>
								<Input
									autoComplete="off"
									className="placeholder:font-extralight placeholder:text-neutral-400/70"
									placeholder={campaingName ?? "Exemplo de campanha..."}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
			</form>
		</Form>
	);
};

export { BannerStripeForm, type BannerStripeFormProps };
