import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";

export const CompletedWorksListPage = (): FunctionComponent => {
	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Виконані роботи</h1>
			<Link className="text-blue-600 underline" to="/completed-works/new">
				Створити
			</Link>
		</div>
	);
};
