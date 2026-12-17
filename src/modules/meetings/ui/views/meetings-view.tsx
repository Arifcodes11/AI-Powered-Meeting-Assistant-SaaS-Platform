"use client";

import { DataTable } from "@/components/data-table";
import { ErrorState } from "@/components/error-state";
import { LoadingState } from "@/components/loading-state";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { columns } from "../components/columns";
import { EmptyState } from "@/components/empty-state";
import { useRouter } from "next/navigation";
import { useMeetingsFilters } from "../../hooks/use-meetings-filters";
import { DataPagination } from "@/components/data-pagination";
import { CircleCheckIcon, ClockArrowUpIcon, VideoIcon } from "lucide-react";

export const MeetingsView = () => {
  const trpc = useTRPC();
  const router = useRouter();
  const [filters,setFilters] = useMeetingsFilters();
  const { data } = useSuspenseQuery(trpc.meetings.getMany.queryOptions({
    ...filters,
  }));

  const stats = [
    { icon: VideoIcon, label: "Meetings here", value: data.items.length },
    {
      icon: ClockArrowUpIcon,
      label: "Upcoming",
      value: data.items.filter((m) => m.status === "upcoming").length,
    },
    {
      icon: CircleCheckIcon,
      label: "Completed",
      value: data.items.filter((m) => m.status === "completed").length,
    },
  ];

  return (
    <div className="flex flex-1 flex-col gap-y-4 px-4 pt-2 pb-6 md:px-8 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-500">
      {data.items.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {stats.map((stat) => (
            <span key={stat.label} className="flex items-center gap-2.5 rounded-2xl bg-white/80 px-4 py-2.5 shadow-sm ring-1 ring-emerald-900/5 backdrop-blur dark:bg-card/80">
              <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-700 dark:text-emerald-300">
                <stat.icon className="size-4" />
              </span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <span className="text-base font-bold tabular-nums text-emerald-950 dark:text-foreground">{stat.value}</span>
            </span>
          ))}
        </div>
      )}
      {data.items.length === 0 ? (
        <EmptyState
          title="Create your first meeting"
          description="Schedule a meeting to connect with others. Each meeting lets you collaborate, share ideas and interact with participants in real time."
        />
      ) : (
        <>
          <DataTable data={data.items} columns={columns} onRowClick={(row) => router.push(`/meetings/${row.id}`)} />
          <DataPagination
            page={filters.page}
            totalPages={data.totalPages}
            onPageChange={(page) => setFilters({ page })}
          />
        </>
      )}
    </div>
  );
};

export const MeetingsViewLoading = () => {
  return (
    <LoadingState
      title="Loading meetings"
      description="This may take a few seconds"
    />
  );
};

export const MeetingsViewError = () => {
  return (
    <ErrorState
      title="Error loading meetings"
      description="Something went wrong"
    />
  );
};
