import { z } from "zod";

export const nameSchema = z
  .string()
  .trim()
  .min(1, "Поле не может быть пустым")
  .refine((v) => v.split(/\s+/).length >= 2, {
    message: "Укажите имя и фамилию через пробел",
  })
  .refine((v) => v.split(/\s+/).length <= 3, {
    message: "Не более 3 слов (фамилия, имя, отчество)",
  })
  .refine(
    (v) => v.split(/\s+/).every((w) => /^[а-яёa-z-]+$/i.test(w)),
    { message: "Только буквы и дефис" }
  );