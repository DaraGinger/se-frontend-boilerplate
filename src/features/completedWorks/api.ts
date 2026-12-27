import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import type {
	CompletedWork,
	CompletedWorkInput,
} from "@/features/completedWorks/types";
import { invalidateEntities, queryKeys, type ApiResponse } from "@/lib/api";
import apiClient from "@/lib/axios";

// Функції для API-запитів
const getCompletedWorks = async (): Promise<Array<CompletedWork>> => {
	const response =
		await apiClient.get<ApiResponse<Array<CompletedWork>>>("/completed-works");
	return response.data.data;
};

const getCompletedWorkById = async (id: number): Promise<CompletedWork> => {
	const response = await apiClient.get<ApiResponse<CompletedWork>>(
		`/completed-works/${id}`
	);
	return response.data.data;
};

const createCompletedWork = async (
	input: CompletedWorkInput
): Promise<CompletedWork> => {
	const response = await apiClient.post<ApiResponse<CompletedWork>>(
		"/completed-works",
		input
	);
	return response.data.data;
};

const updateCompletedWork = async ({
	id,
	data,
}: {
	id: number;
	data: Partial<CompletedWorkInput>;
}): Promise<CompletedWork> => {
	const response = await apiClient.patch<ApiResponse<CompletedWork>>(
		`/completed-works/${id}`,
		data
	);
	return response.data.data;
};

const deleteCompletedWork = async (id: number): Promise<void> => {
	await apiClient.delete(`/completed-works/${id}`);
};

// Хуки для використання в компонентах
export const useCompletedWorks = (): UseQueryResult<Array<CompletedWork>> =>
	useQuery({ queryKey: queryKeys.completedWorks, queryFn: getCompletedWorks });

export const useCompletedWork = (id: number): UseQueryResult<CompletedWork> =>
	useQuery({
		queryKey: [...queryKeys.completedWorks, id],
		queryFn: () => getCompletedWorkById(id),
	});

export const useCreateCompletedWork = (): UseMutationResult<
	CompletedWork,
	Error,
	CompletedWorkInput
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	return useMutation({
		mutationFn: createCompletedWork,
		onSuccess: async () => {
			await invalidateEntities(queryClient);
			await navigate({ to: "/completed-works" });
		},
	});
};

export const useUpdateCompletedWork = (): UseMutationResult<
	CompletedWork,
	Error,
	{ id: number; data: Partial<CompletedWorkInput> }
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	return useMutation({
		mutationFn: updateCompletedWork,
		onSuccess: async () => {
			await invalidateEntities(queryClient);
			await navigate({ to: "/completed-works" });
		},
	});
};

export const useDeleteCompletedWork = (): UseMutationResult<
	void,
	Error,
	number
> => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteCompletedWork,
		onSuccess: () => invalidateEntities(queryClient),
	});
};
