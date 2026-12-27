import { getRouteApi } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";

const route = getRouteApi("/work-types/$workTypeId");

export const WorkTypeEditPage = (): FunctionComponent => {
	const { workTypeId } = route.useParams();

	return (
		<div className="p-4">
			<h1 className="text-2xl font-bold">
				Редагування виду роботи №{workTypeId}
			</h1>
		</div>
	);
};
