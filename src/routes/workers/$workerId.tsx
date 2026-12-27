import { createFileRoute } from "@tanstack/react-router";
import { WorkerEditPage } from "@/features/workers/pages/WorkerEditPage";

export const Route = createFileRoute("/workers/$workerId")({
	component: WorkerEditPage,
});
