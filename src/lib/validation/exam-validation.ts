import { z } from "zod";
import exame from "@/constants/exams/simulado.json";

const questionCodes = exame.map((q) => q.questionCode.toString());

// Gera um shape dinâmico baseado nos questionCodes
const dynamicShape = questionCodes.reduce((shape, code) => {
  shape[code] = z.enum(["A", "B", "C", "D"], {
    required_error: "Selecione uma alternativa",
  });
  return shape;
}, {} as Record<string, z.ZodEnum<["A", "B", "C", "D"]>>);

// Schema correto - um objeto plano com as respostas
const examSchema = z.object(dynamicShape);

// Tipo gerado automaticamente
type ExamSchemaType = z.infer<typeof examSchema>;

export { type ExamSchemaType, examSchema };
