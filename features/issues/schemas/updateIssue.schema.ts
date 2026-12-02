import { z } from "zod";
import { Priority } from "../../../shared/enums/Priority";

export const updateIssueSchema = z.object({
  title: z.string().min(1, "title is required").max(200, "title is too long"),
  description: z.string().max(5000, "description is too long").optional(),
  storyPoints: z
    .number()
    .min(0, "story points must be at least 0")
    .max(40, "story points must be at most 40")
    .optional(),
  priority: z.enum(Priority),
  dueDate: z.date().optional(),
});

export type UpdateIssue = z.infer<typeof updateIssueSchema>;
