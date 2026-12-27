import type { FunctionComponent } from "@/common/types";

export const Loading = (): FunctionComponent => {
	return (
		<p className="animate-pulse p-4 text-gray-500" role="status">
			Завантаження...
		</p>
	);
};
