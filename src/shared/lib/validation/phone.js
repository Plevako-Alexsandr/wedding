import { z } from "zod";

const normalizePhone = (value) => {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && /^[78]/.test(digits)) return "7" + digits.slice(1);
  if (digits.length === 10 && !digits.startsWith("8")) return "7" + digits;
  return digits;
};

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Поле не может быть пустым")
  .transform(normalizePhone)
  .refine((digits) => /^7[3489]\d{9}$/.test(digits), {
    message: "Введите номер в формате +7 XXX XXX-XX-XX",
  });