import type { PaymentType, Position } from "@/features/workers/types";

export const positionLabels: Record<Position, string> = {
	FOREMAN: "Виконроб",
	MASON: "Муляр",
	CARPENTER: "Тесляр",
	ELECTRICIAN: "Електрик",
	PLUMBER: "Сантехнік",
	PAINTER: "Маляр",
	WELDER: "Зварник",
	LABORER: "Різноробочий",
};

export const paymentTypeLabels: Record<PaymentType, string> = {
	HOURLY: "Погодинна",
	DAILY: "Поденна",
	MONTHLY: "Помісячна",
	PIECEWORK: "Відрядна",
};
