import type { QueryClient } from "@tanstack/react-query";

// Бекенд загортає кожну відповідь у { message, data }
export type ApiResponse<T> = {
	message: string;
	data: T;
};

export const queryKeys = {
	workTypes: ["work-types"],
	workers: ["workers"],
	completedWorks: ["completed-works"],
} as const;

// Сутності вкладені одна в одну, тому після будь-якої зміни оновлюємо всі три
export const invalidateEntities = async (
	queryClient: QueryClient
): Promise<void> => {
	await Promise.all(
		Object.values(queryKeys).map((queryKey) =>
			queryClient.invalidateQueries({ queryKey })
		)
	);
};
