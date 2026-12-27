import type { WorkerShort } from "@/features/workers/types";
import type { WorkTypeShort } from "@/features/workTypes/types";

export type CompletedWork = {
	id: number;
	volume: number;
	worker: WorkerShort | null;
	workType: WorkTypeShort | null;
};

export type CompletedWorkInput = {
	workerId: number;
	workTypeId: number;
	volume: number;
};
