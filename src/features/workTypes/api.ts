import {
	useMutation,
	useQuery,
	useQueryClient,
	type UseMutationResult,
	type UseQueryResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import type { WorkType, WorkTypeInput } from "@/features/workTypes/types";
import { invalidateEntities, queryKeys, type ApiResponse } from "@/lib/api";
import apiClient from "@/lib/axios";

// Функції для API-запитів
const getWorkTypes = async (): Promise<Array<WorkType>> => {
	const response =
		await apiClient.get<ApiResponse<Array<WorkType>>>("/work-types");
	return response.data.data;
};

const getWorkTypeById = async (id: number): Promise<WorkType> => {
	const response = await apiClient.get<ApiResponse<WorkType>>(
		`/work-types/${id}`
	);
	return response.data.data;
};

const createWorkType = async (input: WorkTypeInput): Promise<WorkType> => {
	const response = await apiClient.post<ApiResponse<WorkType>>(
		"/work-types",
		input
	);
	return response.data.data;
};

const updateWorkType = async ({
	id,
	data,
}: {
	id: number;
	data: Partial<WorkTypeInput>;
}): Promise<WorkType> => {
	const response = await apiClient.patch<ApiResponse<WorkType>>(
		`/work-types/${id}`,
		data
	);
	return response.data.data;
};

const deleteWorkType = async (id: number): Promise<void> => {
	await apiClient.delete(`/work-types/${id}`);
};

// Хуки для використання в компонентах
export const useWorkTypes = (): UseQueryResult<Array<WorkType>> =>
	useQuery({ queryKey: queryKeys.workTypes, queryFn: getWorkTypes });

export const useWorkType = (id: number): UseQueryResult<WorkType> =>
	useQuery({
		queryKey: [...queryKeys.workTypes, id],
		queryFn: () => getWorkTypeById(id),
	});

export const useCreateWorkType = (): UseMutationResult<
	WorkType,
	Error,
	WorkTypeInput
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	return useMutation({
		mutationFn: createWorkType,
		onSuccess: async () => {
			await invalidateEntities(queryClient);
			await navigate({ to: "/work-types" });
		},
	});
};

export const useUpdateWorkType = (): UseMutationResult<
	WorkType,
	Error,
	{ id: number; data: Partial<WorkTypeInput> }
> => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	return useMutation({
		mutationFn: updateWorkType,
		onSuccess: async () => {
			await invalidateEntities(queryClient);
			await navigate({ to: "/work-types" });
		},
	});
};

export const useDeleteWorkType = (): UseMutationResult<void, Error, number> => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteWorkType,
		onSuccess: () => invalidateEntities(queryClient),
	});
};
