import type { SxProps } from "@mui/material";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import type { Theme } from "@mui/system";
import { useRef, useState } from "react";

export type SelectableTextInputProps = {
	value: string;
	onBlur?: (value: string) => void;
	acceptOnEnter?: boolean;
	multiline?: boolean;
	minRows?: number;
	maxRows?: number;
	required?: boolean;
	sxInput?: SxProps<Theme>;
	sxLabel?: SxProps<Theme>;
};

export function SelectableTextInput({
	value,
	onBlur,
	acceptOnEnter,
	multiline,
	minRows,
	maxRows,
	required,
	sxInput = [],
	sxLabel = [],
}: SelectableTextInputProps) {
	const [isEditMode, setIsEditMode] = useState<boolean>(false);
	const inputRef = useRef<HTMLInputElement>(null);

	const handleBlur = (value: string) => {
		if (!required || value) {
			onBlur?.(value);
		}
		setIsEditMode(false);
	};

	const handleFieldSelect = () => {
		setIsEditMode(true);
	};

	return isEditMode ? (
		<TextField
			inputRef={inputRef}
			fullWidth
			size="small"
			variant="standard"
			defaultValue={value} // uncontrolled
			onBlur={(event) => handleBlur(event.target.value)}
			onKeyDown={(e) => {
				if (e.key === "Enter" && acceptOnEnter) handleBlur(inputRef.current?.value!);
			}}
			autoFocus={isEditMode}
			multiline={multiline}
			minRows={minRows}
			maxRows={maxRows}
			required={required}
			sx={[
				{
					borderRadius: "5px",
				},
				...[sxInput].flat(),
			]}
		/>
	) : (
		<Typography
			onClick={handleFieldSelect}
			sx={[
				{
					height: minRows + "rem",
					whiteSpace: "pre-wrap",
					cursor: "text",
					minWidth: 100,
				},
				...[sxLabel].flat(),
			]}
		>
			{value ?? ""}
		</Typography>
	);
}
