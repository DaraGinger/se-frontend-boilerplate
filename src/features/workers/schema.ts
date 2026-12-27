import { z } from "zod";
import { PAYMENT_TYPES, POSITIONS } from "@/features/workers/types";

// Правила повторюють валідацію бекенду
export const workerSchema = z
	.object({
		lastName: z
			.string()
			.trim()
			.min(1, "Вкажіть прізвище")
			.max(50, "Не більше 50 символів"),
		firstName: z
			.string()
			.trim()
			.min(1, "Вкажіть ім’я")
			.max(50, "Не більше 50 символів"),
		middleName: z.string().trim().max(50, "Не більше 50 символів"),
		phoneNumber: z
			.string()
			.trim()
			.regex(/^(\+?[0-9\s\-()]{7,20})?$/, "7–20 цифр, на початку можна +"),
		position: z.enum(POSITIONS, { error: "Оберіть посаду" }),
		paymentType: z.enum(PAYMENT_TYPES, { error: "Оберіть тип оплати" }),
		rate: z
			.number({ error: "Вкажіть ставку" })
			.min(0, "Ставка не може бути від’ємною"),
		hireDate: z.string().min(1, "Вкажіть дату прийняття"),
		terminationDate: z.string(),
	})
	.refine(
		(data) => !data.terminationDate || data.terminationDate >= data.hireDate,
		{
			message: "Дата звільнення не може бути раніше дати прийняття",
			path: ["terminationDate"],
		}
	);

export type WorkerFormData = z.infer<typeof workerSchema>;
