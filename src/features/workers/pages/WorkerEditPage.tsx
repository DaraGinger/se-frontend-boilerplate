import { getRouteApi } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { useWorker, useUpdateWorker } from "@/features/workers/api";
import { WorkerForm } from "@/features/workers/components/WorkerForm";

const route = getRouteApi("/workers/$workerId");

export const WorkerEditPage = (): FunctionComponent => {
	const id = Number(route.useParams().workerId);
	const { data: worker, isPending, error } = useWorker(id);
	const updateMutation = useUpdateWorker();

	if (isPending) return <Loading />;
	if (error) return <ErrorMessage error={error} />;

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Редагування працівника №{id}</h1>
			<ErrorMessage error={updateMutation.error} />
			<WorkerForm
				key={id}
				isPending={updateMutation.isPending}
				initialValues={{
					lastName: worker.lastName,
					firstName: worker.firstName,
					middleName: worker.middleName ?? "",
					phoneNumber: worker.phoneNumber ?? "",
					position: worker.position,
					paymentType: worker.paymentType,
					rate: worker.rate,
					hireDate: worker.hireDate,
					terminationDate: worker.terminationDate ?? "",
				}}
				onSubmit={(data) => {
					updateMutation.mutate({ id, data });
				}}
			/>
		</div>
	);
};
