import Link from "next/link";
import { RocketIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_FREE_AGENTS, MAX_FREE_MEETINGS } from "@/modules/premium/constants";

export const DashboardTrial = () => {
  const trpc = useTRPC();
  const { data } = useQuery(trpc.premium.getFreeUsage.queryOptions());

  if (!data) return null;

  const rows = [
    { label: "Agents", count: data.agentCount, max: MAX_FREE_AGENTS },
    { label: "Meetings", count: data.meetingCount, max: MAX_FREE_MEETINGS },
  ];

  return (
    <div className="w-full rounded-3xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-white/[0.13]">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
          <RocketIcon className="size-4" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold">Free Trial</p>
          <p className="text-[11px] text-emerald-100/60">Your workspace usage</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3.5">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-emerald-50/80">{row.label}</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 font-semibold tabular-nums">
                {row.count}/{row.max}
              </span>
            </div>
            <Progress
              value={(row.count / row.max) * 100}
              className="h-1.5 bg-white/15 [&_[data-slot=progress-indicator]]:bg-emerald-300"
            />
          </div>
        ))}
      </div>
      <Button
        className="mt-4 h-9 w-full rounded-full bg-white font-semibold text-emerald-900 shadow-md shadow-black/10 transition-transform hover:bg-emerald-50 motion-safe:hover:scale-[1.02]"
        asChild
      >
        <Link href="/upgrade">Upgrade</Link>
      </Button>
    </div>
  );
};
