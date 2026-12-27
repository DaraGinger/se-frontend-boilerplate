import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import {
	cellClassName,
	createLinkClassName,
	deleteClassName,
} from "@/components/ui/classNames";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { useDeleteWorker, useWorkers } from "@/features/workers/api";
import { paymentTypeLabels, positionLabels } from "@/features/workers/labels";

export const WorkersListPage = (): FunctionComponent => {
	const { data: workers, isPending, error } = useWorkers();
	const deleteMutation = useDeleteWorker();

	const handleDelete = (id: number): void => {
		if (
			window.confirm(
				"Видалити працівника? Його виконані роботи теж буде видалено."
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
				<h1 className="text-2xl font-bold">Працівники</h1>
				<Link className={createLinkClassName} to="/workers/new">
					Створити
				</Link>
			</div>
			<ErrorMessage error={deleteMutation.error} />
			<table className="min-w-full">
				<thead>
					<tr>
						<th className={cellClassName}>ПІБ</th>
						<th className={cellClassName}>Посада</th>
						<th className={cellClassName}>Оплата</th>
						<th className={cellClassName}>Ставка</th>
						<th className={cellClassName}>Дії</th>
					</tr>
				</thead>
				<tbody>
					{workers.map((item) => (
						<tr key={item.id}>
							<td className={cellClassName}>{item.fullName}</td>
							<td className={cellClassName}>{positionLabels[item.position]}</td>
							<td className={cellClassName}>
								{paymentTypeLabels[item.paymentType]}
							</td>
							<td className={cellClassName}>{item.rate}</td>
							<td className={cellClassName}>
								<Link
									className="mr-4 text-indigo-600"
									params={{ workerId: String(item.id) }}
									to="/workers/$workerId"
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
			{workers.length === 0 && (
				<p className="p-4 text-gray-500">Записів ще немає.</p>
			)}
		</div>
	);
};
