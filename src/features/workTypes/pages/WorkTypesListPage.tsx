import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import {
	cellClassName,
	createLinkClassName,
	deleteClassName,
} from "@/components/ui/classNames";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { useDeleteWorkType, useWorkTypes } from "@/features/workTypes/api";

export const WorkTypesListPage = (): FunctionComponent => {
	const { data: workTypes, isPending, error } = useWorkTypes();
	const deleteMutation = useDeleteWorkType();

	const handleDelete = (id: number): void => {
		if (
			window.confirm(
				"Видалити вид роботи? Пов’язані виконані роботи теж буде видалено."
			)
		) {
			deleteMutation.mutate(id);
		}
	};

	if (isPending) return <Loading />;
	if (error) return <ErrorMessage error={error} />;

	return (
		<div className="p-4">
			<div className="mb-4 flex items-center justify-between">
				<h1 className="text-2xl font-bold">Види робіт</h1>
				<Link className={createLinkClassName} to="/work-types/new">
					Створити
				</Link>
			</div>
			<ErrorMessage error={deleteMutation.error} />
			<table className="min-w-full">
				<thead>
					<tr>
						<th className={cellClassName}>Назва</th>
						<th className={cellClassName}>Ціна</th>
						<th className={cellClassName}>Дії</th>
					</tr>
				</thead>
				<tbody>
					{workTypes.map((item) => (
						<tr key={item.id}>
							<td className={cellClassName}>{item.name}</td>
							<td className={cellClassName}>{item.price}</td>
							<td className={cellClassName}>
								<Link
									className="mr-4 text-indigo-600"
									params={{ workTypeId: String(item.id) }}
									to="/work-types/$workTypeId"
								>
									Редагувати
								</Link>
								<button
									className={deleteClassName}
									disabled={deleteMutation.isPending}
									type="button"
									onClick={() => {
										handleDelete(item.id);
									}}
								>
									Видалити
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			{workTypes.length === 0 && (
				<p className="p-4 text-gray-500">Записів ще немає.</p>
			)}
		</div>
	);
};
