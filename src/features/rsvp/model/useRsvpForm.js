import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { rsvpSchema } from "./rsvpSchema";

export const useRsvpForm = () =>
  useForm({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      guestName: "",
      guestPhone: "",
      attendance: null,
      // quantity: 1,
      // congratulations: "",
    },
    mode: "onBlur",   // валидация при blur — как у тебя было
  });