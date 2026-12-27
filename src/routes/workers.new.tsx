import { createFileRoute } from "@tanstack/react-router";
import { WorkerCreatePage } from "@/features/workers/pages/WorkerCreatePage";

export const Route = createFileRoute("/workers/new")({
	component: WorkerCreatePage,
});
