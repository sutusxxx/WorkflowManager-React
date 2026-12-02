import { Breadcrumbs as BreadcrumbsMui } from "@mui/material";
import type { ReactNode } from "react";

export type BreadcrumbsSegment = {
	title: string;
	to?: string | { pathname?: string; search?: string; hash?: string };
};

export type BreadcrumsProps = {
	children: ReactNode;
};

export default function Breadcrumbs({ children }: BreadcrumsProps) {
	return <BreadcrumbsMui>{children}</BreadcrumbsMui>;
}
