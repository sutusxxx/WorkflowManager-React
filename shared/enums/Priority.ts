export const Priority = {
	HIGHEST: "HIGHEST",
	HIGH: "HIGH",
	MEDIUM: "MEDIUM",
	LOW: "LOW",
	LOWEST: "LOWEST",
	BLOCKER: "BLOCKER",
	MINOR: "MINOR",
} as const;

export type Priority = keyof typeof Priority;
