"use server";
import { db } from "@/lib/utils";
import serviceSession from "@/services/service-session";

const verifyAccount = async () => {
	const session = await serviceSession();
	if (!session?.user.Email) return false;

	const admins = await db.admins.findUniqueOrThrow({
		where: { email: session?.user.Email },
	});

	if (!admins?.email) throw new Error();

	return true
};

export { verifyAccount };
