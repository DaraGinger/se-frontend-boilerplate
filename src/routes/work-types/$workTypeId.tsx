import { createFileRoute } from "@tanstack/react-router";
import { WorkTypeEditPage } from "@/features/workTypes/pages/WorkTypeEditPage";

export const Route = createFileRoute("/work-types/$workTypeId")({
	component: WorkTypeEditPage,
});
