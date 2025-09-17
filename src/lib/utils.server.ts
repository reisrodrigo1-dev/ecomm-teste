import { ACCESS } from "@/env";
import { auth } from "@/auth";

const verifyAccount = async () => {
	const session = await auth();

	return true;
	if (!ACCESS?.includes(session?.user.email))
		throw new Error("Acesso inválido");

	return true;
};

export { verifyAccount };
