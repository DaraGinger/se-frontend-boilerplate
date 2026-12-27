import { z } from "zod";

// Правила повторюють валідацію бекенду
export const workTypeSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Вкажіть назву")
		.max(100, "Не більше 100 символів"),
	price: z
		.number({ error: "Вкажіть ціну" })
		.min(0, "Ціна не може бути від’ємною"),
});

export type WorkTypeFormData = z.infer<typeof workTypeSchema>;
