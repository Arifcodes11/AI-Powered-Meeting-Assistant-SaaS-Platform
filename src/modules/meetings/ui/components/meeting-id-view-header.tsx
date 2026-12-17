import {
  ChevronRightIcon,
  TrashIcon,
  PencilIcon,
  MoreVerticalIcon,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface Props {
  meetingId: string;
  meetingName: string;
  onEdit: () => void;
  onRemove: () => void;
}

export const MeetingIdViewHeader = ({
  meetingId,
  meetingName,
  onEdit,
  onRemove,
}: Props) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white/80 px-5 py-4 shadow-sm ring-1 ring-emerald-900/5 backdrop-blur dark:bg-card/80 dark:ring-white/5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild className="text-sm font-medium text-muted-foreground transition-colors hover:text-emerald-700 dark:hover:text-emerald-300">
              <Link href="/meetings">My Meetings</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="text-emerald-600 [&>svg]:size-4">
            <ChevronRightIcon />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink
              asChild
              className="text-xl font-bold tracking-tight text-emerald-950 capitalize dark:text-foreground"
            >
              <Link href={`/meetings/${meetingId}`}>{meetingName}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <DropdownMenu modal = {false}>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="size-10 rounded-full bg-emerald-50 text-emerald-900 ring-1 ring-emerald-600/10 transition-transform hover:bg-emerald-100 motion-safe:hover:scale-105 dark:bg-emerald-500/10 dark:text-emerald-200 dark:hover:bg-emerald-500/20" aria-label="More actions">
                <MoreVerticalIcon className="size-5"/>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align = "end">
            <DropdownMenuItem onClick = {onEdit}>
                <PencilIcon className="size-4 text-emerald-700 dark:text-emerald-300"/>
                Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick = {onRemove}>
                <TrashIcon className="size-4 text-red-600"/>
                Delete
            </DropdownMenuItem>
        </DropdownMenuContent>

      </DropdownMenu>
    </div>
  );
};
