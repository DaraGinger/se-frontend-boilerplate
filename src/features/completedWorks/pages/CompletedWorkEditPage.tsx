import { getRouteApi } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import {
	useCompletedWork,
	useUpdateCompletedWork,
} from "@/features/completedWorks/api";
import { CompletedWorkForm } from "@/features/completedWorks/components/CompletedWorkForm";
import { useWorkers } from "@/features/workers/api";
import { useWorkTypes } from "@/features/workTypes/api";

const route = getRouteApi("/completed-works/$completedWorkId");

export const CompletedWorkEditPage = (): FunctionComponent => {
	const id = Number(route.useParams().completedWorkId);
	const completedWork = useCompletedWork(id);
	const workers = useWorkers();
	const workTypes = useWorkTypes();
	const updateMutation = useUpdateCompletedWork();

	if (completedWork.isPending || workers.isPending || workTypes.isPending) {
		return <Loading />;
	}
	if (completedWork.error) {
		return <ErrorMessage error={completedWork.error} />;
	}
	if (workers.error) return <ErrorMessage error={workers.error} />;
	if (workTypes.error) return <ErrorMessage error={workTypes.error} />;

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">
				Редагування виконаної роботи №{id}
			</h1>
			<ErrorMessage error={updateMutation.error} />
			<CompletedWorkForm
				key={id}
				isPending={updateMutation.isPending}
				workTypes={workTypes.data}
				workers={workers.data}
				initialValues={{
					workerId: completedWork.data.worker?.id ?? 0,
					workTypeId: completedWork.data.workType?.id ?? 0,
					volume: completedWork.data.volume,
				}}
				onSubmit={(data) => {
					updateMutation.mutate({ id, data });
				}}
			/>
		</div>
	);
};
