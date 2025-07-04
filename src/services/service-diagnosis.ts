"use server";

import {
  diagnosisSchema,
  type DiagnosisValidationType,
} from "@/lib/validation/diagnosis-validation";
import { cookies } from "next/headers";

const getProfile = async (data: DiagnosisValidationType) => {
  const parsed = await diagnosisSchema.parseAsync(data);

  const cookie = await cookies();

  console.log(parsed);
  throw new Error("teste");
};

export { getProfile };
