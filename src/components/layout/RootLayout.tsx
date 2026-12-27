import { Link, Outlet } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";

export const RootLayout = (): FunctionComponent => {
	return (
		<>
			<nav className="flex gap-4 border-b p-4">
				<Link activeProps={{ className: "font-bold" }} to="/">
					Головна
				</Link>
				<Link activeProps={{ className: "font-bold" }} to="/work-types">
					Види робіт
				</Link>
				<Link activeProps={{ className: "font-bold" }} to="/workers">
					Працівники
				</Link>
				<Link activeProps={{ className: "font-bold" }} to="/completed-works">
					Виконані роботи
				</Link>
			</nav>
			<Outlet />
		</>
	);
};
