import { z } from "zod";


export const clientSchema = z.object({

  name: z
    .string()
    .min(3, "O nome deve ter pelo menos 3 caracteres"),


  email: z
    .string()
    .email("Digite um email válido"),


  phone: z
    .string()
    .min(10, "Telefone inválido"),

});


export type ClientFormData = z.infer<typeof clientSchema>;