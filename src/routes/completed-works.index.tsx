import { createFileRoute } from "@tanstack/react-router";
import { CompletedWorksListPage } from "@/features/completedWorks/pages/CompletedWorksListPage";

export const Route = createFileRoute("/completed-works/")({
	component: CompletedWorksListPage,
});
