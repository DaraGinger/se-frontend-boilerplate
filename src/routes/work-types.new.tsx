import { createFileRoute } from "@tanstack/react-router";
import { WorkTypeCreatePage } from "@/features/workTypes/pages/WorkTypeCreatePage";

export const Route = createFileRoute("/work-types/new")({
	component: WorkTypeCreatePage,
});
