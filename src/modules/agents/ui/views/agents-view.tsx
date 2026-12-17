"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { LoadingState } from "@/components/loading-state";
import { ErrorState } from "@/components/error-state";
import { DataTable } from "@/components/data-table";
import { columns } from "../components/columns";
import { EmptyState } from "@/components/empty-state";
import { useAgentsFilters } from "../../hooks/use-agents-filters";
import { DataPagination } from "../components/data-pagination";
import { useRouter } from "next/navigation";
import { BotIcon, VideoIcon } from "lucide-react";


export const AgentsView = () => {
  const router = useRouter();
  const [filters,setFilters] = useAgentsFilters();

  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.agents.getMany.queryOptions({
    ...filters,
  }));

  const stats = [
    { icon: BotIcon, label: "Agents here", value: data.items.length },
    {
      icon: VideoIcon,
      label: "Meetings covered",
      value: data.items.reduce((sum, agent) => sum + agent.meetingCount, 0),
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
          title="Create your first agent"
          description="Create an agent to join your meetings. Each agent will follow your instructions and can interact with participants during the call."
        />
      ) : (
        <>
          <DataTable
            data={data.items}
            columns={columns}
            onRowClick={(row) => router.push(`/agents/${row.id}`)}
          />
          <DataPagination
            page={filters.page}
            totalPages={data.totalPages}
            onPageChange={(page) => setFilters({ page })}
          />
        </>
      )}
    </div>
  );
  // Add error and data rendering logic as needed
};

export const AgentsViewLoading = () => {
  return (
    <LoadingState
      title="Loading agents"
      description="This may take a few seconds"
    />
  );
};

export const AgentsViewError = () => {
  return (
    <ErrorState
      title="Error loading agents"
      description="Something went wrong"
    />
  );
};
