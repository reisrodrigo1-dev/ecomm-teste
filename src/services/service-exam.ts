"use server";

import { api } from "@/lib/api";
import type { ExamSchemaType } from "@/lib/validation/exam-validation";

interface PostSchema {
  answers: {
    questionCode: number | string;
    userAnswer: "A" | "B" | "C" | "D";
  }[];
  profile: {
    dificuldades: string;
    tempoParado?: number;
    timesDoneOab?: number;
    currentlyStudying: "sim" | "nao";
    graduated: "sim" | "nao";
    haveDoneOab: "sim" | "nao";
  };
  time: {
    seconds: number;
    formated: string;
  };
}

const submitExam = async (data: ExamSchemaType) => {
  const finalData: PostSchema["answers"] = Object.entries(data).map((item) => ({
    questionCode: item[0],
    userAnswer: item[1],
  }));

  return await api.post<unknown, PostSchema>(
    "http://localhost:3002/corrigir",
    {
      answers: finalData,
      profile: {
        currentlyStudying: "nao",
        haveDoneOab: "nao",
        graduated: "nao",
        tempoParado: 1,
        timesDoneOab: 1,
        dificuldades: "qlqr coisa",
      },
      time: { formated: "00:00:00", seconds: 300 },
    }
  );

  
};

export { submitExam };
