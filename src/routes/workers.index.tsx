import { createFileRoute } from "@tanstack/react-router";
import { WorkersListPage } from "@/features/workers/pages/WorkersListPage";

export const Route = createFileRoute("/workers/")({
	component: WorkersListPage,
});
