import { Badge, badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Separator } from "@radix-ui/react-separator";

interface RegisterStepsProps {
	stepActive: 1 | 2;
}

const RegisterSteps = ({ stepActive }: RegisterStepsProps) => {
	return (
		<div className="flex w-full items-center justify-between gap-5">
			<Badge className="z-2 text-nowrap bg-accent-primary px-4 py-2 text-white">
				Dados Pessoais
			</Badge>
			<Separator
				className={cn(
					"h-[1px] w-full bg-muted-foreground/20",
					stepActive === 2 && "bg-accent-primary",
				)}
			/>
			<Badge
				className={cn(
					stepActive !== 2 && badgeVariants({ variant: "secondary" }),
					"z-10 bg-secondary px-4 py-2 text-nowrap",
					stepActive === 2 && "bg-accent-primary",
				)}
			>
				Dados de acesso
			</Badge>
		</div>
	);
};

export { RegisterSteps, type RegisterStepsProps };
