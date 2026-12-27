import { createFileRoute } from "@tanstack/react-router";
import { WorkTypesListPage } from "@/features/workTypes/pages/WorkTypesListPage";

export const Route = createFileRoute("/work-types/")({
	component: WorkTypesListPage,
});
