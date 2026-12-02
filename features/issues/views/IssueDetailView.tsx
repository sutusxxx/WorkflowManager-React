import { Box, Button, Chip, IconButton, Skeleton, Stack, Typography } from "@mui/material";
import { format } from "date-fns";
import { memo, useState } from "react";
import StatusSelect from "../components/StatusSelect";
import AddIcon from "@mui/icons-material/Add";
import { SelectableTextInput } from "../../../components/inputs/SelectableTextInput";
import MetaChip from "../../../components/misc/MetaChip";
import { QUERY_PARAM } from "../../../shared/constants/queries.constant";
import { useIssueDetail } from "../hooks/useIssueDetail";
import UpdateIssueForm from "../forms/UpdateIssueForm";
import { IssueType } from "../../../shared/enums/IssueType";
import CreateIssueForm from "../forms/CreateIssueForm";
import IssueTypeIcon from "../components/IssueTypeIcon";
import PriorityIcon from "../components/PriorityIcon";
import SubIssueList from "../components/SubIssueList";
import Dialog from "../../../components/misc/Dialog";
import Breadcrumbs from "../../../components/navigation/Breadcrumbs";
import Link from "../../../components/navigation/Link";
import GridContainer from "../../../components/layouts/GridContainer";
import GridItem from "../../../components/layouts/GridItem";
import BorderedContainer from "../../../components/layouts/BorderedContainer";
import LabelWrapper from "../../../components/Texts/LabelWrapper";

export function IssueDetailSkeleton() {
	return (
		<Stack spacing={2} sx={{ p: 3 }}>
			<Stack direction="row" alignItems="center" gap={1}>
				<Skeleton width={100} height={30} />
			</Stack>
			<Skeleton width={280} height={60} />
			<GridContainer>
				<GridItem size={8}>
					<Skeleton height={40} />
				</GridItem>
				<GridItem size={4}>
					<Skeleton height={40} />
				</GridItem>
			</GridContainer>
			<GridContainer>
				<GridItem size={6}>
					<Skeleton variant="rectangular" height={160} />
				</GridItem>
				<GridItem size={6}>
					<Skeleton variant="rectangular" height={160} />
				</GridItem>
			</GridContainer>
			<Skeleton variant="rectangular" height={100} />
			<Skeleton variant="rectangular" height={50} />
		</Stack>
	);
}

type IssueDetailViewProps = {
	issueKey: string;
};

const IssueDetailView = memo(({ issueKey }: IssueDetailViewProps) => {
	const { issue, error, update, createChild, changeStatus } = useIssueDetail(issueKey);

	const [openForm, setOpenForm] = useState<"create" | "update" | null>(null);

	if (error || !issue) return null;

	return (
		<>
			<GridContainer>
				<GridItem size={12}>
					<Breadcrumbs>
						<Link>Issues</Link>
						{issue.parent && (
							<Link to={{ search: `?${QUERY_PARAM.SELECTED_ISSUE}=${issue.parent.key}` }}>
								{issue.parent.key}
							</Link>
						)}
						<Chip label={issue.key} color="primary" size="small" />
					</Breadcrumbs>
				</GridItem>
				<GridItem size={12}>
					<SelectableTextInput
						value={issue.title}
						onBlur={(value) => update({ title: value.trim() })}
						acceptOnEnter
						required
					/>
				</GridItem>
				<GridItem size={10}>
					<GridContainer columns={1}>
						<GridItem size={1}>
							<LabelWrapper
								label="Type:"
								render={() => <IssueTypeIcon issueType={issue.type} showText />}
							/>
						</GridItem>
						<GridItem size={1}>
							<LabelWrapper
								label="Priority:"
								render={() => <PriorityIcon priority={issue.priority} showText />}
							/>
						</GridItem>
					</GridContainer>
				</GridItem>
				<GridItem size={2}>
					<Button variant="outlined" size="small" onClick={() => setOpenForm("update")}>
						Edit
					</Button>
				</GridItem>
				<GridItem size={12}>
					<GridContainer>
						<GridItem size={7}>
							<GridContainer>
								<GridItem size={12}>
									<Stack direction="row" gap={1}>
										{issue.dueDate && (
											<MetaChip
												label="Due date:"
												value={format(issue.dueDate, "yyyy-MM-dd")}
												color="primary"
											/>
										)}
										{issue.storyPoints && (
											<MetaChip
												label="Story points:"
												value={`${issue.storyPoints}`}
												color="primary"
											/>
										)}
									</Stack>
								</GridItem>
								<GridItem size={12}>
									<LabelWrapper
										label="Description:"
										position="top"
										render={() => (
											<SelectableTextInput
												value={issue.description}
												onBlur={(value) => update({ description: value.trim() })}
												multiline
												minRows={6}
												maxRows={16}
											/>
										)}
									/>
								</GridItem>
							</GridContainer>
						</GridItem>
						<GridItem size={5}>
							<BorderedContainer>
								<StatusSelect
									status={issue.status}
									statuses={issue.project.statuses}
									onChange={changeStatus}
								/>
								<LabelWrapper
									label="Assigned"
									position="top"
									render={() => <SelectableTextInput value={issue.assigned?.username} />}
								/>
								<LabelWrapper
									label="Reporter"
									position="top"
									render={() => <SelectableTextInput value={issue.reporter?.username} />}
								/>
								<LabelWrapper
									label={`Created at (${issue.createdBy.username})`}
									position="top"
									render={() => (
										<Typography variant="body2">
											{format(issue.createdAt, "MMM d, yyyy · HH:mm")}
										</Typography>
									)}
								/>
								<LabelWrapper
									label={`Updated at (${issue.modifiedBy.username})`}
									position="top"
									render={() => (
										<Typography variant="body2">
											{format(issue.updatedAt, "MMM d, yyyy · HH:mm")}
										</Typography>
									)}
								/>
							</BorderedContainer>
						</GridItem>
					</GridContainer>
				</GridItem>
				<GridItem size={12}>
					{issue.linkedIssues?.length > 0 && (
						<>
							<BorderedContainer>
								<Typography
									variant="caption"
									color="text.secondary"
									sx={{
										mb: 1,
										display: "block",
										textTransform: "uppercase",
										letterSpacing: 1,
									}}
								>
									Linked issues
								</Typography>
								<Stack spacing={0.5}>
									{issue.linkedIssues.map((linkedIssue) => (
										<Stack
											key={linkedIssue.targetIssue.key}
											direction="row"
											alignItems="center"
											gap={1}
											sx={{
												py: 0.5,
												borderBottom: "0.5px solid",
												borderColor: "divider",
											}}
										>
											<Typography variant="caption" color="text.secondary">
												{linkedIssue.linkType}
											</Typography>
											<Typography variant="body2">{linkedIssue.targetIssue.key}</Typography>
										</Stack>
									))}
								</Stack>
							</BorderedContainer>
						</>
					)}
				</GridItem>
				<GridItem size={12}>
					{issue.type !== IssueType.SUBTASK && (
						<>
							<BorderedContainer>
								<Stack direction="row" justifyContent="space-between">
									<Typography
										variant="caption"
										color="text.secondary"
										sx={{
											mb: 1,
											display: "block",
											textTransform: "uppercase",
											letterSpacing: 1,
										}}
									>
										Sub-issues
									</Typography>
									<IconButton size="small" onClick={() => setOpenForm("create")}>
										<AddIcon fontSize="small" />
									</IconButton>
								</Stack>
								<SubIssueList subIssues={issue.children} />
							</BorderedContainer>
						</>
					)}
				</GridItem>
				<GridItem size={12}>
					<BorderedContainer>
						<Typography
							variant="caption"
							color="text.secondary"
							sx={{
								mb: 1,
								display: "block",
								textTransform: "uppercase",
								letterSpacing: 1,
							}}
						>
							Comments
						</Typography>
						<Box
							sx={{
								p: 3,
								textAlign: "center",
								bgcolor: "action.hover",
								borderRadius: 1,
								border: "1px dashed",
								borderColor: "divider",
							}}
						>
							<Typography variant="body2" color="text.disabled">
								Comments will appear here
							</Typography>
						</Box>
					</BorderedContainer>
				</GridItem>
			</GridContainer>

			<Dialog open={!!openForm} onClose={() => setOpenForm(null)}>
				{openForm === "update" ? (
					<UpdateIssueForm
						issue={issue}
						onSave={(updateIssue) => {
							update(updateIssue);
							setOpenForm(null);
						}}
					/>
				) : (
					<CreateIssueForm
						project={issue.project}
						allowedTypes={
							issue.type === IssueType.EPIC
								? [IssueType.STORY, IssueType.BUGFIX, IssueType.TASK]
								: [IssueType.SUBTASK]
						}
						onSave={(createdIssue) => {
							createChild(createdIssue);
							setOpenForm(null);
						}}
					/>
				)}
			</Dialog>
		</>
	);
});

export default IssueDetailView;
