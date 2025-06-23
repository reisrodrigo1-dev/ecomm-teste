"use client";
import { Spinner } from "@/components/special/spinner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getUserDetails } from "@/services/service-details";
import { useQuery } from "@tanstack/react-query";

const UserConfig = () => {
	const { data: details, isPending } = useQuery({
		queryKey: ["user-details"],
		queryFn: () => getUserDetails(),
	});

	if (isPending) return <Spinner />;

	return (
		<div className="col gap-5">
			<Label>Nome</Label>
			<Input
				disabled
				value={details?.Name}
			/>
			<Label>Sobrenome</Label>
			<Input
				disabled
				value={details?.LastName}
			/>
			<Label>Email</Label>
			<Input
				disabled
				value={details?.BestEmail ?? details?.Email}
			/>
			<Label>CPF</Label>
			<Input
				disabled
				value={details?.CPF}
			/>
			{details?.MainPhone && details.MainPhone.length > 0 && (
				<div>
					<Label>Telefone Principal</Label>
					<Input
						disabled
						value={details?.MainPhone}
					/>
				</div>
			)}
		</div>
	);
};

export { UserConfig };
