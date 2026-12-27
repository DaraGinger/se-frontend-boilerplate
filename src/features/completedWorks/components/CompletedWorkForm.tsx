import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { inputClassName, submitClassName } from "@/components/forms/classNames";
import { Field } from "@/components/forms/Field";
import {
	completedWorkSchema,
	type CompletedWorkFormData,
} from "@/features/completedWorks/schema";
import type { WorkerShort } from "@/features/workers/types";
import type { WorkTypeShort } from "@/features/workTypes/types";

export const CompletedWorkForm = ({
	initialValues,
	isPending,
	workers,
	workTypes,
	onSubmit,
}: {
	initialValues?: CompletedWorkFormData;
	isPending: boolean;
	workers: Array<WorkerShort>;
	workTypes: Array<WorkTypeShort>;
	onSubmit: (data: CompletedWorkFormData) => void;
}): FunctionComponent => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<CompletedWorkFormData>({
		resolver: zodResolver(completedWorkSchema),
		// values оновлює форму, коли з сервера приходять свіжі дані
		...(initialValues && { values: initialValues }),
		resetOptions: { keepDirtyValues: true },
	});

	return (
		<form
			noValidate
			className="max-w-md space-y-4"
			onSubmit={handleSubmit(onSubmit)}
		>
			<Field error={errors.workerId?.message} label="Працівник">
				<select
					className={inputClassName}
					{...register("workerId", { setValueAs: Number })}
				>
					<option value="">— оберіть —</option>
					{workers.map((item) => (
						<option key={item.id} value={item.id}>
							{item.fullName}
						</option>
					))}
				</select>
			</Field>
			<Field error={errors.workTypeId?.message} label="Вид роботи">
				<select
					className={inputClassName}
					{...register("workTypeId", { setValueAs: Number })}
				>
					<option value="">— оберіть —</option>
					{workTypes.map((item) => (
						<option key={item.id} value={item.id}>
							{item.name}
						</option>
					))}
				</select>
			</Field>
			<Field error={errors.volume?.message} label="Обсяг">
				<input
					className={inputClassName}
					step="0.01"
					type="number"
					{...register("volume", { valueAsNumber: true })}
				/>
			</Field>

			<button className={submitClassName} disabled={isPending} type="submit">
				{isPending ? "Збереження..." : "Зберегти"}
			</button>
		</form>
	);
};
