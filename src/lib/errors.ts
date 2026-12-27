import { isAxiosError } from "axios";

type ApiError = { errorMessage?: string };

// Повідомлення, яке повернув бекенд, або загальний текст помилки
export const getErrorMessage = (error: Error): string =>
	(isAxiosError<ApiError>(error) && error.response?.data.errorMessage) ||
	error.message;
