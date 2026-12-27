import type { WorkTypeShort } from "@/features/workTypes/types";

export const POSITIONS = [
	"FOREMAN",
	"MASON",
	"CARPENTER",
	"ELECTRICIAN",
	"PLUMBER",
	"PAINTER",
	"WELDER",
	"LABORER",
] as const;
export type Position = (typeof POSITIONS)[number];

export const PAYMENT_TYPES = [
	"HOURLY",
	"DAILY",
	"MONTHLY",
	"PIECEWORK",
] as const;
export type PaymentType = (typeof PAYMENT_TYPES)[number];

export type WorkerShort = {
	id: number;
	fullName: string;
	position: Position;
};

export type Worker = WorkerShort & {
	firstName: string;
	lastName: string;
	middleName: string | null;
	phoneNumber: string | null;
	paymentType: PaymentType;
	rate: number;
	hireDate: string;
	terminationDate: string | null;
	isActive: boolean;
	user: { id: number; email: string; username: string } | null;
	completedWorks: Array<{
		id: number;
		volume: number;
		workType: WorkTypeShort | null;
	}>;
};

// Те, що надсилаємо на сервер під час створення та оновлення
export type WorkerInput = {
	firstName: string;
	lastName: string;
	middleName?: string | null;
	phoneNumber?: string | null;
	position: Position;
	paymentType: PaymentType;
	rate: number;
	hireDate: string;
	terminationDate?: string | null;
	userId?: number | null;
};
