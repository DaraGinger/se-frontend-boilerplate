import { getRouteApi } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";

const route = getRouteApi("/workers/$workerId");

export const WorkerEditPage = (): FunctionComponent => {
	const { workerId } = route.useParams();

	return (
		<div className="p-4">
			<h1 className="text-2xl font-bold">Редагування працівника №{workerId}</h1>
		</div>
	);
};
