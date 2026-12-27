import type { FunctionComponent } from "@/common/types";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { useCreateWorkType } from "@/features/workTypes/api";
import { WorkTypeForm } from "@/features/workTypes/components/WorkTypeForm";

export const WorkTypeCreatePage = (): FunctionComponent => {
	const createMutation = useCreateWorkType();

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Новий вид роботи</h1>
			<ErrorMessage error={createMutation.error} />
			<WorkTypeForm
				isPending={createMutation.isPending}
				onSubmit={(data) => {
					createMutation.mutate(data);
				}}
			/>
		</div>
	);
};
