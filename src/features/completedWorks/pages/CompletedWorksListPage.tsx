import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import {
	cellClassName,
	createLinkClassName,
	deleteClassName,
} from "@/components/ui/classNames";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import {
	useDeleteCompletedWork,
	useCompletedWorks,
} from "@/features/completedWorks/api";

export const CompletedWorksListPage = (): FunctionComponent => {
	const { data: completedWorks, isPending, error } = useCompletedWorks();
	const deleteMutation = useDeleteCompletedWork();

	const handleDelete = (id: number): void => {
		if (window.confirm("Видалити виконану роботу?")) {
			deleteMutation.mutate(id);
		}
	};

	if (isPending) return <Loading />;
	if (error) return <ErrorMessage error={error} />;

	return (
		<div className="p-4">
			<div className="mb-4 flex items-center justify-between">
				<h1 className="text-2xl font-bold">Виконані роботи</h1>
				<Link className={createLinkClassName} to="/completed-works/new">
					Створити
				</Link>
			</div>
			<ErrorMessage error={deleteMutation.error} />
			<table className="min-w-full">
				<thead>
					<tr>
						<th className={cellClassName}>Працівник</th>
						<th className={cellClassName}>Вид роботи</th>
						<th className={cellClassName}>Обсяг</th>
						<th className={cellClassName}>Дії</th>
					</tr>
				</thead>
				<tbody>
					{completedWorks.map((item) => (
						<tr key={item.id}>
							<td className={cellClassName}>{item.worker?.fullName}</td>
							<td className={cellClassName}>{item.workType?.name}</td>
							<td className={cellClassName}>{item.volume}</td>
							<td className={cellClassName}>
								<Link
									className="mr-4 text-indigo-600"
									params={{ completedWorkId: String(item.id) }}
									to="/completed-works/$completedWorkId"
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
			{completedWorks.length === 0 && (
				<p className="p-4 text-gray-500">Записів ще немає.</p>
			)}
		</div>
	);
};
