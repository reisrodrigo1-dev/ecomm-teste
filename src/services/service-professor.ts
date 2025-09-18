"use server";
import { api } from "@/lib/api";
import { cache } from "react";

const getProfessorList = async () =>
	await api.get<Professor[]>("/Marketplaces/List", {
		cacheable: "force-cache",
		revalidate: 18000, // 5 Hours
	});

const getProfessorByUrl = cache(
	async ({ url }: { url: string }): Promise<Professor> =>
		api.get(`/Marketplaces/Teacher?URL=${url}`),
);

export { getProfessorList, getProfessorByUrl };
