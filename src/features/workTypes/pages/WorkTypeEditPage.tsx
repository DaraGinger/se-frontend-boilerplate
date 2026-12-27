import { getRouteApi } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { useWorkType, useUpdateWorkType } from "@/features/workTypes/api";
import { WorkTypeForm } from "@/features/workTypes/components/WorkTypeForm";

const route = getRouteApi("/work-types/$workTypeId");

export const WorkTypeEditPage = (): FunctionComponent => {
	const id = Number(route.useParams().workTypeId);
	const { data: workType, isPending, error } = useWorkType(id);
	const updateMutation = useUpdateWorkType();

	if (isPending) return <Loading />;
	if (error) return <ErrorMessage error={error} />;

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Редагування виду роботи №{id}</h1>
			<ErrorMessage error={updateMutation.error} />
			<WorkTypeForm
				key={id}
				initialValues={{ name: workType.name, price: workType.price }}
				isPending={updateMutation.isPending}
				onSubmit={(data) => {
					updateMutation.mutate({ id, data });
				}}
			/>
		</div>
	);
};
