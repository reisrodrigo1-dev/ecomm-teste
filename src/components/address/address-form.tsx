"use client";
import { InputCheckboxCustom } from "@/components/form/input/input-checkbox-custom";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Spinner } from "@/components/special/spinner";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { toastData } from "@/constants/toast-data";
import { useAddressId } from "@/hooks/handle-get-address";
import { formatCEP } from "@/lib/formatters";
import {
	type TRegisterAddressValidation,
	registerAddressValidation,
} from "@/lib/register-address-validation";
import {
	getAddressDetails,
	registerNewAddress,
} from "@/services/service-address";
import { useModal } from "@/store/modal-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const AddressForm = () => {
	const { handleAddressModalOpen } = useModal();
	const { refresh } = useRouter();
	const form = useForm<TRegisterAddressValidation>({
		resolver: zodResolver(registerAddressValidation),
		defaultValues: {
			postalCode: "",
			state: "",
			city: "",
			number: "",
			complement: "",
			name: "",
			district: "",
			street: "",
			isMainAddress: false,
		},
	});

	const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatCEP(e.target.value);
		form.setValue("postalCode", formatted);
	};

	const postalCode = form.watch("postalCode").replace(/\D/g, "");
	const { refetch } = useAddressId();

	const {
		isLoading,
		data: addressDetails,
		isSuccess,
	} = useQuery({
		queryKey: ["get-address-details", postalCode],
		queryFn: async () => {
			if (postalCode.length === 8) {
				try {
					const res = await getAddressDetails(postalCode);

					if (res) {
						form.setValue("city", res.City.Name);
						form.setValue("state", res.State.ShortName);
						form.setValue("district", res.bairro);
						form.setValue("street", res.logradouro);
						return res;
					}
					return null;
				} catch (e) {
					if (e instanceof Error) toast.error(e.message);
					return null;
				}
			}
			return null;
		},
		enabled: postalCode.length === 8, // Só executa quando o CEP estiver completo
		retry: false, // Não repete a requisição em caso de erro
		staleTime: 60000, // Cache de 1 minuto para CEPs já consultados
	});

	const { mutate: registerAddress, isPending } = useMutation({
		mutationKey: ["save-address"],
		mutationFn: ({
			data,
			addressDetails,
		}: {
			data: TRegisterAddressValidation;
			addressDetails: Pick<Address, "CityId" | "StateId">;
		}) =>
			registerNewAddress({
				...data,
				city: String(addressDetails.CityId),
				state: String(addressDetails.StateId),
			}),
		onSuccess: () => {
			toast.success(toastData.address.success);
			handleAddressModalOpen();
			refetch();
			refresh();
		},
		onError: (e) => toast.error(e.message),
	});

	const handleSubmit = async (data: TRegisterAddressValidation) => {
		if (!addressDetails || !isSuccess)
			return toast.error(toastData.generic.error);

		registerAddress({ data, addressDetails });
	};

	return (
		<Form {...form}>
			<form
				name="address-form"
				id="address-form"
				onSubmit={form.handleSubmit(handleSubmit)}
				className="grid grid-cols-5 gap-3"
			>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					placeholder="Nome do destinatário"
					className="col-span-3"
					name="name"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="postalCode"
					placeholder="CEP"
					className="col-span-2"
					onChange={handleCepChange}
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="street"
					placeholder="Endereço"
					disabled={isLoading}
					className="col-span-3"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="number"
					placeholder="Número"
					disabled={isLoading}
					className="col-span-1"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="complement"
					placeholder="complement"
					disabled={isLoading}
					className="col-span-1"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="district"
					placeholder="Bairro"
					disabled={isLoading}
					className="col-span-2"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="city"
					placeholder="Cidade"
					disabled
					className="col-span-2"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="state"
					placeholder="UF"
					disabled
				/>
				<InputCheckboxCustom<TRegisterAddressValidation>
					control={form.control}
					name="isMainAddress"
					type="checkbox"
					label="Usar como endereço principal"
					className="col-span-4"
				/>

				<Button
					form="address-form"
					variant={"mc"}
					className="col-span-1"
					type="submit"
					disabled={isPending}
				>
					{isPending && <Spinner />}
					{!isPending && "Salvar"}
				</Button>
			</form>
		</Form>
	);
};

export { AddressForm };
