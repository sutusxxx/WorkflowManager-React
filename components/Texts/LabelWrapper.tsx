import { Stack } from "@mui/material";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export type LabelProps = {
	label: string;
	render: () => ReactNode;
	position?: "left" | "top";
};

export default function LabelWrapper({ label, render, position = "left" }: LabelProps) {
	return (
		<Stack direction={position === "left" ? "row" : "column"} spacing={position === "left" ? 0.5 : 0}>
			<Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
				{label}
			</Typography>
			{render()}
		</Stack>
	);
}
