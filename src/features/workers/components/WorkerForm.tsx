import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { inputClassName, submitClassName } from "@/components/forms/classNames";
import { Field } from "@/components/forms/Field";
import { workerSchema, type WorkerFormData } from "@/features/workers/schema";
import { paymentTypeLabels, positionLabels } from "@/features/workers/labels";
import { PAYMENT_TYPES, POSITIONS } from "@/features/workers/types";

export const WorkerForm = ({
	initialValues,
	isPending,
	onSubmit,
}: {
	initialValues?: WorkerFormData;
	isPending: boolean;
	onSubmit: (data: WorkerFormData) => void;
}): FunctionComponent => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<WorkerFormData>({
		resolver: zodResolver(workerSchema),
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
			<Field error={errors.lastName?.message} label="Прізвище">
				<input className={inputClassName} {...register("lastName")} />
			</Field>
			<Field error={errors.firstName?.message} label="Ім’я">
				<input className={inputClassName} {...register("firstName")} />
			</Field>
			<Field error={errors.middleName?.message} label="По батькові">
				<input className={inputClassName} {...register("middleName")} />
			</Field>
			<Field error={errors.phoneNumber?.message} label="Телефон">
				<input
					className={inputClassName}
					type="tel"
					{...register("phoneNumber")}
				/>
			</Field>
			<Field error={errors.position?.message} label="Посада">
				<select className={inputClassName} {...register("position")}>
					<option value="">— оберіть —</option>
					{POSITIONS.map((value) => (
						<option key={value} value={value}>
							{positionLabels[value]}
						</option>
					))}
				</select>
			</Field>
			<Field error={errors.paymentType?.message} label="Тип оплати">
				<select className={inputClassName} {...register("paymentType")}>
					<option value="">— оберіть —</option>
					{PAYMENT_TYPES.map((value) => (
						<option key={value} value={value}>
							{paymentTypeLabels[value]}
						</option>
					))}
				</select>
			</Field>
			<Field error={errors.rate?.message} label="Ставка">
				<input
					className={inputClassName}
					step="0.01"
					type="number"
					{...register("rate", { valueAsNumber: true })}
				/>
			</Field>
			<Field error={errors.hireDate?.message} label="Дата прийняття">
				<input
					className={inputClassName}
					type="date"
					{...register("hireDate")}
				/>
			</Field>
			<Field error={errors.terminationDate?.message} label="Дата звільнення">
				<input
					className={inputClassName}
					type="date"
					{...register("terminationDate")}
				/>
			</Field>

			<button className={submitClassName} disabled={isPending} type="submit">
				{isPending ? "Збереження..." : "Зберегти"}
			</button>
		</form>
	);
};
