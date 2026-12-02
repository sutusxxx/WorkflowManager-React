import { Breadcrumbs as BreadcrumbsMui, Typography } from "@mui/material";
import Chip from "@mui/material/Chip";
import Link from "./Link";

export type BreadcrumbsSegment = {
  title: string;
  to?: string | { pathname?: string, search?: string, hash?: string };
}

export type BreadcrumsProps = {
  path: BreadcrumbsSegment[];
}

export default function Breadcrumbs({ path }: BreadcrumsProps) {
  return (
    <BreadcrumbsMui>
      {path.map((segment, index) => {

        if (index < path.length - 1)
          return segment.to
            ? <Link to={segment.to}>{segment.title}</Link>
            : <Typography variant="caption" color="text.disabled">{segment.title}</Typography>

        return <Chip label={segment.title} color="primary" size="small" />
      })}
    </BreadcrumbsMui>
  )
}