import { getRouteApi } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";

const route = getRouteApi("/completed-works/$completedWorkId");

export const CompletedWorkEditPage = (): FunctionComponent => {
	const { completedWorkId } = route.useParams();

	return (
		<div className="p-4">
			<h1 className="text-2xl font-bold">
				Редагування виконаної роботи №{completedWorkId}
			</h1>
		</div>
	);
};
