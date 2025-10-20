"use server";

interface Return {
	ok: boolean;
	email: string | null;
}

const verifyAccount = async (): Promise<Return> => {
	// const session = await serviceSession();
	// if (!session?.user.Email) return { ok: false, email: null };

	// const admins = await db.admins.findUnique({
	// 	where: { email: session?.user.Email },
	// });

	// if (!admins?.email) return;
	return { ok: false, email: null };
	// return { ok: true, email: session.user.Email };
};

export { verifyAccount };
