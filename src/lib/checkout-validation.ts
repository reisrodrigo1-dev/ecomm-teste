import { z } from "zod";

const baseSchema = z.object({
  paymentMethod: z.enum(["card", "pix", "billet"]),
});

const pixSchema = baseSchema.extend({
  paymentMethod: z.literal("pix"),
});

const billetSchema = baseSchema.extend({
  paymentMethod: z.literal("billet"),
});

const creditCardSchema = baseSchema.extend({
  AddressId: z.string(),
  Number: z
    .string()
    .min(16, { message: "O número do cartão precisa ter 16 digitos." })
    .max(19, { message: "O número do cartão precisa ter 16 digitos." })
    .transform((val) => val.replace(/[^0-9]+/g, "")),
  CVV: z
    .string()
    .min(3, { message: "Deve conter 3 ou 4 digitos" })
    .max(4, { message: "Deve conter 3 ou 4 digitos" }),
  CPF: z
    .string()
    .min(11, { message: "O CPF precisa ter 11 digitos." })
    .max(14, { message: "O CPF precisa ter 11 digitos." })
    .transform((val) => val.replace(/[^0-9]+/g, "")),
  expireDate: z
    .string()
    .length(5, { message: "Insira uma data válida." })
    .nonempty(),
  qtyInstallment: z
    .string()
    .min(1, { message: "Selecione o número de parcelas" })
    .max(2, { message: "Número de parcelas inválido" })
    .regex(/^(1[0-2]|[1-9])$/, { message: "Número de parcelas deve ser entre 1 e 12" }),
  HolderName: z.string().min(3, { message: "Nome do portador é obrigatório" }),
  cardType: z.enum(["recurrent", "credit"]),
  paymentMethod: z.literal("card"),
});

const checkoutSchema = z.discriminatedUnion("paymentMethod", [
  pixSchema,
  creditCardSchema,
  billetSchema,
]);

type TCheckoutSchema = z.infer<typeof checkoutSchema>;
type TCreditCardSchema = z.infer<typeof creditCardSchema>;

export {
  type TCheckoutSchema,
  type TCreditCardSchema,
  checkoutSchema,
  creditCardSchema,
};