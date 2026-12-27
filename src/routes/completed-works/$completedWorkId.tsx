import { createFileRoute } from "@tanstack/react-router";
import { CompletedWorkEditPage } from "@/features/completedWorks/pages/CompletedWorkEditPage";

export const Route = createFileRoute("/completed-works/$completedWorkId")({
	component: CompletedWorkEditPage,
});
