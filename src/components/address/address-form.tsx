"use client";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { formatCEP } from "@/lib/formatters";
import {
	registerAddressValidation,
	type TRegisterAddressValidation,
} from "@/lib/register-address-validation";
import { getAddressDetails } from "@/services/service-address";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

interface AddressFormProps {}

const AddressForm = (props: AddressFormProps) => {
	const form = useForm<TRegisterAddressValidation>({
		values: {
			city: "",
			isMainAddress: false,
			name: "",
			number: "",
			postalCode: "",
			state: "",
			street: "",
			complement: "",
			district: "",
		},
		resolver: zodResolver(registerAddressValidation),
	});

	const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatCEP(e.target.value);
		form.setValue("postalCode", formatted);
	};

	const postalCode = form.watch("postalCode");

	const { isLoading } = useQuery({
		queryKey: ["get-address-details", postalCode],
		queryFn: async () => {
			if (postalCode.replace(/\D/g, "").length === 8) {
				try {
					const res = await getAddressDetails(postalCode.replace(/\D/g, ""));
					if (res) {
						form.setValue("city", res.city);
						form.setValue("state", res.state);
						form.setValue("district", res.district);
						form.setValue("street", res.address);
						return res;
					}
					return null;
				} catch (error) {
					console.error("Erro ao buscar o endereço:", error);
					return null;
				}
			}
			return null;
		},
		enabled: postalCode.replace(/\D/g, "").length === 8, // Só executa quando o CEP estiver completo
		retry: false, // Não repete a requisição em caso de erro
		staleTime: 60000, // Cache de 1 minuto para CEPs já consultados
	});

	const handleSubmit = () => {};

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit()}
				className="grid grid-cols-5 gap-5"
			>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="postalCode"
					label="CEP"
					className="col-span-5"
					onChange={handleCepChange}
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="street"
					label="Endereço"
					disabled={isLoading}
					className="col-span-4"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="number"
					label="Numero"
					disabled={isLoading}
					className="col-span-1"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="district"
					label="Bairro"
					disabled={isLoading}
					className="col-span-2"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="city"
					label="Cidade"
					disabled
					className="col-span-2"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="state"
					label="UF"
					disabled
				/>
				<div className="col-span-5 flex justify-end">
					<Button variant={"mc"}>Salvar</Button>
				</div>
			</form>
		</Form>
	);
};

export { AddressForm, type AddressFormProps };
