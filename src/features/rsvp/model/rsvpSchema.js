import { z } from "zod";
import { nameSchema, phoneSchema } from "@/shared/lib/validation";

export const rsvpSchema = z.object({
  guestName: nameSchema,
  guestPhone: phoneSchema,
  attendance: z.enum(["yes", "maybe", "no"], {
    error: () => ({ message: "Выберите вариант присутствия - Приду | Пока не знаю | Не смогу" }),
  }),
  congratulations: z.string().optional(),
});