"use client";
import { format } from "date-fns";
import { ColumnDef } from "@tanstack/react-table";
import { MeetingGetMany } from "../../types";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { Badge } from "@/components/ui/badge"; // Your UI Badge component
import {
  CircleCheckIcon,
  CircleXIcon,
  ClockArrowUpIcon,
  ClockFadingIcon,
  CornerDownRightIcon,
  ListChecksIcon,
  LoaderIcon,
} from "lucide-react"; // Icons from lucide-react
import { cn,formatDuration } from "@/lib/utils";


const statusIconMap = {
  upcoming: ClockArrowUpIcon,
  active: LoaderIcon,
  completed: CircleCheckIcon,
  processing: LoaderIcon,
  cancelled: CircleXIcon,
};
const statusColorMap = {
  upcoming: "bg-amber-500/15 text-amber-800 ring-amber-600/20 dark:text-amber-300",
  active: "bg-emerald-500/15 text-emerald-800 ring-emerald-600/25 dark:text-emerald-300",
  completed: "bg-emerald-600 text-white ring-emerald-600 shadow-sm shadow-emerald-600/30",
  cancelled: "bg-rose-500/15 text-rose-800 ring-rose-600/20 dark:text-rose-300",
  processing: "bg-teal-500/15 text-teal-800 ring-teal-600/20 dark:text-teal-300",
};

export const columns: ColumnDef<MeetingGetMany[number]>[] = [
  {
    accessorKey: "name",
    header: "Meeting Name",
    cell: ({ row }) => (
      <div className="flex items-center gap-x-3.5">
        <GeneratedAvatar
          variant="botttsNeutral"
          seed={row.original.agent.name}
          className="size-11 shrink-0 rounded-2xl ring-1 ring-emerald-900/10 transition-transform motion-safe:group-hover:scale-105"
        />
        <div className="flex min-w-0 flex-col gap-y-1">
        <span className="truncate text-[15px] font-semibold capitalize">{row.original.name}</span>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <div className="flex items-center gap-x-1">
            <CornerDownRightIcon className="size-3 text-emerald-600" />
            <span className="text-sm text-muted-foreground max-w-[200px] truncate capitalize">
              {row.original.agent.name}
            </span>
          </div>
          <span className="text-sm text-muted-foreground">
            {row.original.startedAt
              ? format(row.original.startedAt, "MMM d")
              : ""}
          </span>
          {(row.original.actionItems?.length ?? 0) > 0 && (
            <Badge
              variant="secondary"
              className="bg-emerald-500/15 text-emerald-800 border-emerald-800/10 [&>svg]:size-3"
            >
              <ListChecksIcon />
              {row.original.actionItems!.filter((item) => item.done).length}/
              {row.original.actionItems!.length} actions
            </Badge>
          )}
        </div>
        </div>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const Icon =
        statusIconMap[row.original.status as keyof typeof statusIconMap];

      return (
        <Badge
          variant="outline"
          className={cn(
            "rounded-full px-3 py-1 font-semibold capitalize ring-1 [&>svg]:size-3.5",
            statusColorMap[row.original.status as keyof typeof statusColorMap]
          )}
        >
          <Icon
            className={cn(
              row.original.status === "processing" && "animate-spin"
            )}
          />
          {row.original.status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "duration",
    header: "Duration",
    cell: ({ row }) => (
      <Badge
        variant="outline"
        className="flex items-center gap-x-1.5 rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-900 ring-1 ring-emerald-600/10 capitalize [&>svg]:size-3.5 dark:bg-emerald-500/10 dark:text-emerald-200"
      >
        <ClockFadingIcon className="text-emerald-600" />
        {row.original.duration
          ? formatDuration(row.original.duration)
          : "No duration"}
      </Badge>
    ),
  },
];
