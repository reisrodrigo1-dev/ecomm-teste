import { z } from "zod";

const registerAddressValidation = z.object({
  postalCode: z
    .string()
    .min(1, { message: "O CEP é obrigatório." })
    .length(9, { message: "O CEP deve ter 9 caracteres (formato: 00000-000)." })
    .regex(/^\d{5}-\d{3}$/, { message: "CEP deve estar no formato 00000-000." }),
  
  state: z
    .string()
    .min(1, { message: "O estado é obrigatório." })
    .min(2, { message: "Estado deve ter pelo menos 2 caracteres." }),
  
  city: z
    .string()
    .min(1, { message: "A cidade é obrigatória." })
    .min(2, { message: "Cidade deve ter pelo menos 2 caracteres." }),
  
  number: z
    .string()
    .min(1, { message: "O número é obrigatório." })
    .regex(/^\d+[a-zA-Z]*$/, { message: "Número deve conter apenas dígitos e letras." }),
  
  name: z
    .string()
    .min(1, { message: "O nome é obrigatório." })
    .min(3, { message: "O nome deve ter pelo menos 3 caracteres." })
    .max(100, { message: "O nome não pode exceder 100 caracteres." })
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, { message: "Nome deve conter apenas letras e espaços." }),
  
  district: z
    .string()
    .min(1, { message: "O bairro é obrigatório." })
    .min(2, { message: "Bairro deve ter pelo menos 2 caracteres." })
    .max(100, { message: "Bairro não pode exceder 100 caracteres." }),
  
  street: z
    .string()
    .min(1, { message: "O logradouro é obrigatório." })
    .min(3, { message: "Logradouro deve ter pelo menos 3 caracteres." })
    .max(200, { message: "Logradouro não pode exceder 200 caracteres." }),
  
  // Campos opcionais no final para melhor compatibilidade
  isMainAddress: z.boolean().optional(),
  complement: z.string().optional(),
});

// Schema alternativo para CEP sem máscara (apenas dígitos)
const registerAddressValidationUnmasked = z.object({
  postalCode: z
    .string()
    .min(1, { message: "O CEP é obrigatório." })
    .length(8, { message: "O CEP deve ter 8 dígitos." })
    .regex(/^\d{8}$/, { message: "CEP deve conter apenas números." })
    .transform((val) => `${val.slice(0, 5)}-${val.slice(5)}`),
  
  state: z
    .string()
    .min(1, { message: "O estado é obrigatório." })
    .min(2, { message: "Estado deve ter pelo menos 2 caracteres." }),
  
  city: z
    .string()
    .min(1, { message: "A cidade é obrigatória." })
    .min(2, { message: "Cidade deve ter pelo menos 2 caracteres." }),
  
  number: z
    .string()
    .min(1, { message: "O número é obrigatório." })
    .regex(/^\d+[a-zA-Z]*$/, { message: "Número deve conter apenas dígitos e letras." }),
  
  name: z
    .string()
    .min(1, { message: "O nome é obrigatório." })
    .min(3, { message: "O nome deve ter pelo menos 3 caracteres." })
    .max(100, { message: "O nome não pode exceder 100 caracteres." })
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, { message: "Nome deve conter apenas letras e espaços." }),
  
  district: z
    .string()
    .min(1, { message: "O bairro é obrigatório." })
    .min(2, { message: "Bairro deve ter pelo menos 2 caracteres." })
    .max(100, { message: "Bairro não pode exceder 100 caracteres." }),
  
  street: z
    .string()
    .min(1, { message: "O logradouro é obrigatório." })
    .min(3, { message: "Logradouro deve ter pelo menos 3 caracteres." })
    .max(200, { message: "Logradouro não pode exceder 200 caracteres." }),
  
  isMainAddress: z.boolean().optional(),
  complement: z.string().optional(),
});

type TRegisterAddressValidation = z.infer<typeof registerAddressValidation>;
type TRegisterAddressValidationUnmasked = z.infer<typeof registerAddressValidationUnmasked>;

export { 
  type TRegisterAddressValidation, 
  type TRegisterAddressValidationUnmasked,
  registerAddressValidation,
  registerAddressValidationUnmasked
};