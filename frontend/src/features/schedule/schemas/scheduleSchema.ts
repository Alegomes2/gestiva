import { z } from "zod";


export const scheduleSchema = z.object({

  clientId: z
    .string()
    .min(1, "Selecione um cliente"),

  service: z
    .string()
    .min(2, "Informe o serviço"),

  date: z
    .string()
    .min(1, "Informe a data"),

  time: z
    .string()
    .min(1, "Informe o horário"),

  status: z
    .enum([
      "scheduled",
      "confirmed",
      "completed",
      "cancelled",
    ]),

  notes: z
    .string()
    .optional(),

});


export type ScheduleFormData =
  z.infer<typeof scheduleSchema>;