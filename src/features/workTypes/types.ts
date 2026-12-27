import type { WorkerShort } from "@/features/workers/types";

export type WorkTypeShort = {
	id: number;
	name: string;
	price: number;
};

export type WorkType = WorkTypeShort & {
	completedWorks: Array<{
		id: number;
		volume: number;
		worker: WorkerShort | null;
	}>;
};

export type WorkTypeInput = {
	name: string;
	price?: number;
};
