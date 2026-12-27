import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import type { Worker, WorkerInput } from "@/features/workers/types";
import { invalidateEntities, queryKeys, type ApiResponse } from "@/lib/api";
import apiClient from "@/lib/axios";

// Функції для API-запитів
const getWorkers = async (): Promise<Array<Worker>> => {
	const response = await apiClient.get<ApiResponse<Array<Worker>>>("/workers");
	return response.data.data;
};

const getWorkerById = async (id: number): Promise<Worker> => {
	const response = await apiClient.get<ApiResponse<Worker>>(`/workers/${id}`);
	return response.data.data;
};

const createWorker = async (input: WorkerInput): Promise<Worker> => {
	const response = await apiClient.post<ApiResponse<Worker>>("/workers", input);
	return response.data.data;
};

const updateWorker = async ({
	id,
	data,
}: {
	id: number;
	data: Partial<WorkerInput>;
}): Promise<Worker> => {
	const response = await apiClient.patch<ApiResponse<Worker>>(
		`/workers/${id}`,
		data
	);
	return response.data.data;
};

const deleteWorker = async (id: number): Promise<void> => {
	await apiClient.delete(`/workers/${id}`);
};

// Хуки для використання в компонентах
export const useWorkers = (): UseQueryResult<Array<Worker>> =>
	useQuery({ queryKey: queryKeys.workers, queryFn: getWorkers });

export const useWorker = (id: number): UseQueryResult<Worker> =>
	useQuery({
		queryKey: [...queryKeys.workers, id],
		queryFn: () => getWorkerById(id),
	});

export const useCreateWorker = (): UseMutationResult<
	Worker,
	Error,
	WorkerInput
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	return useMutation({
		mutationFn: createWorker,
		onSuccess: async () => {
			await invalidateEntities(queryClient);
			await navigate({ to: "/workers" });
		},
	});
};

export const useUpdateWorker = (): UseMutationResult<
	Worker,
	Error,
	{ id: number; data: Partial<WorkerInput> }
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	return useMutation({
		mutationFn: updateWorker,
		onSuccess: async () => {
			await invalidateEntities(queryClient);
			await navigate({ to: "/workers" });
		},
	});
};

export const useDeleteWorker = (): UseMutationResult<void, Error, number> => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteWorker,
		onSuccess: () => invalidateEntities(queryClient),
	});
};
