import type { ReactNode } from "react";
import type { FunctionComponent } from "@/common/types";

export const Field = ({
	label,
	error,
	children,
}: {
	label: string;
	error?: string | undefined;
	children: ReactNode;
}): FunctionComponent => {
	return (
		<div>
			<label className="block font-medium">
				{label}
				{children}
			</label>
			{error && <p className="mt-1 text-sm text-red-500">{error}</p>}
		</div>
	);
};
