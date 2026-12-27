import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { inputClassName, submitClassName } from "@/components/forms/classNames";
import { Field } from "@/components/forms/Field";
import {
	workTypeSchema,
	type WorkTypeFormData,
} from "@/features/workTypes/schema";

export const WorkTypeForm = ({
	initialValues,
	isPending,
	onSubmit,
}: {
	initialValues?: WorkTypeFormData;
	isPending: boolean;
	onSubmit: (data: WorkTypeFormData) => void;
}): FunctionComponent => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<WorkTypeFormData>({
		resolver: zodResolver(workTypeSchema),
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
			<Field error={errors.name?.message} label="Назва">
				<input className={inputClassName} {...register("name")} />
			</Field>
			<Field error={errors.price?.message} label="Ціна за одиницю">
				<input
					className={inputClassName}
					step="0.01"
					type="number"
					{...register("price", { valueAsNumber: true })}
				/>
			</Field>

			<button className={submitClassName} disabled={isPending} type="submit">
				{isPending ? "Збереження..." : "Зберегти"}
			</button>
		</form>
	);
};
