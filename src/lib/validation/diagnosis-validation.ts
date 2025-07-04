import { z } from "zod";

const diagnosisSchema = z
  .object({
    alreadyDoOAB: z.union([z.literal("true"), z.literal("false")]),
    manyTimesOAB: z.number().optional(),
    alreadyGraduated: z.union([z.literal("true"), z.literal("false")]),
    currentlyStudying: z.union([z.literal("true"), z.literal("false")]),
    timeNotCurrentlyStudying: z.number().optional(),
    difficulties: z.string().min(5).max(100),
  })
  .superRefine((input, ctx) => {
    if (
      input.alreadyDoOAB === "true" &&
      (!input.manyTimesOAB || input.manyTimesOAB <= 0)
    ) {
      return ctx.addIssue({
        message: "Selecione a quantidade de vezes que fez a prova",
        path: ["manyTimesOAB"],
        code: z.ZodIssueCode.custom,
      });
    }

    if (
      input.currentlyStudying === "false" &&
      (!input.timeNotCurrentlyStudying || input.timeNotCurrentlyStudying <= 0)
    ) {
      return ctx.addIssue({
        message: "Selecione quantos meses esta parado",
        path: ["timeNotCurrentlyStudying"],
        code: z.ZodIssueCode.custom,
      });
    }
  });

type DiagnosisValidationType = z.infer<typeof diagnosisSchema>;

export { diagnosisSchema, type DiagnosisValidationType };
