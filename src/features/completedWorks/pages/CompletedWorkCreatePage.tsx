import type { FunctionComponent } from "@/common/types";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { useCreateCompletedWork } from "@/features/completedWorks/api";
import { CompletedWorkForm } from "@/features/completedWorks/components/CompletedWorkForm";
import { useWorkers } from "@/features/workers/api";
import { useWorkTypes } from "@/features/workTypes/api";

export const CompletedWorkCreatePage = (): FunctionComponent => {
	const workers = useWorkers();
	const workTypes = useWorkTypes();
	const createMutation = useCreateCompletedWork();

	if (workers.isPending || workTypes.isPending) return <Loading />;
	if (workers.error) return <ErrorMessage error={workers.error} />;
	if (workTypes.error) return <ErrorMessage error={workTypes.error} />;

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Нова виконана робота</h1>
			<ErrorMessage error={createMutation.error} />
			<CompletedWorkForm
				isPending={createMutation.isPending}
				workTypes={workTypes.data}
				workers={workers.data}
				onSubmit={(data) => {
					createMutation.mutate(data);
				}}
			/>
		</div>
	);
};
