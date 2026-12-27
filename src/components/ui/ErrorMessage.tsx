import type { FunctionComponent } from "@/common/types";
import { getErrorMessage } from "@/lib/errors";

export const ErrorMessage = ({
	error,
}: {
	error: Error | null;
}): FunctionComponent => {
	if (!error) return null;

	return (
		<p className="my-2 text-red-600" role="alert">
			Помилка: {getErrorMessage(error)}
		</p>
	);
};
