import { z } from "zod";

// Правила повторюють валідацію бекенду
export const completedWorkSchema = z.object({
	workerId: z
		.number({ error: "Оберіть працівника" })
		.int()
		.positive("Оберіть працівника"),
	workTypeId: z
		.number({ error: "Оберіть вид роботи" })
		.int()
		.positive("Оберіть вид роботи"),
	volume: z
		.number({ error: "Вкажіть обсяг" })
		.positive("Обсяг має бути більшим за 0"),
});

export type CompletedWorkFormData = z.infer<typeof completedWorkSchema>;
