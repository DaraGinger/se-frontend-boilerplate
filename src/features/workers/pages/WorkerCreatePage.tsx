import type { FunctionComponent } from "@/common/types";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { useCreateWorker } from "@/features/workers/api";
import { WorkerForm } from "@/features/workers/components/WorkerForm";

export const WorkerCreatePage = (): FunctionComponent => {
	const createMutation = useCreateWorker();

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Новий працівник</h1>
			<ErrorMessage error={createMutation.error} />
			<WorkerForm
				isPending={createMutation.isPending}
				onSubmit={(data) => {
					createMutation.mutate(data);
				}}
			/>
		</div>
	);
};
