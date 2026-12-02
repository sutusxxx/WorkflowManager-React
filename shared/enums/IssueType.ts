export const IssueType = {
	EPIC: "EPIC",
	STORY: "STORY",
	BUGFIX: "BUGFIX",
	TASK: "TASK",
	SUBTASK: "SUBTASK",
} as const;

export type IssueType = keyof typeof IssueType;
