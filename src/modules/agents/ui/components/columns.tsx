"use client";

import { ColumnDef } from "@tanstack/react-table";
import { AgentsGetMany } from "../../types";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { Badge } from "@/components/ui/badge"; // Your UI Badge component
import { CornerDownRightIcon, VideoIcon } from "lucide-react"; // Icons from lucide-react


export const columns: ColumnDef<AgentsGetMany[number]>[] = [
  {
    accessorKey: "name",
    header: "Agent Name",
    cell: ({ row }) => (
      <div className="flex items-center gap-x-3.5">
        <GeneratedAvatar
          variant="botttsNeutral"
          seed={row.original.name}
          className="size-11 shrink-0 rounded-2xl ring-1 ring-emerald-900/10 transition-transform motion-safe:group-hover:scale-105"
        />
        <div className="flex min-w-0 flex-col gap-y-1">
          <span className="truncate text-[15px] font-semibold capitalize">{row.original.name}</span>
          <div className="flex items-center gap-x-1.5">
            <CornerDownRightIcon className="size-3 shrink-0 text-emerald-600" />
            <span className="text-sm text-muted-foreground max-w-[320px] truncate">
              {row.original.instructions}
            </span>
          </div>
        </div>
      </div>
    )
  },
  {
  accessorKey: "meetingsCount",
  header: "Meetings",
  cell: ({row}) => (
    <Badge
      variant="outline"
      className="flex items-center gap-x-1.5 rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-900 ring-1 ring-emerald-600/10 [&>svg]:size-3.5 dark:bg-emerald-500/10 dark:text-emerald-200"
    >
      <VideoIcon className="text-emerald-600" />
      {row.original.meetingCount}{" "} {row.original.meetingCount === 1 ? "meeting" : "meetings"}
    </Badge>
  ),
}

];
