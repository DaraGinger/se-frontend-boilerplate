import { createFileRoute } from "@tanstack/react-router";
import { CompletedWorkCreatePage } from "@/features/completedWorks/pages/CompletedWorkCreatePage";

export const Route = createFileRoute("/completed-works/new")({
	component: CompletedWorkCreatePage,
});
