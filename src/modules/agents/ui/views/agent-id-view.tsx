"use client";
import { useRouter } from "next/navigation";
import { ErrorState } from "@/components/error-state";
import { LoadingState } from "@/components/loading-state";
import { useTRPC } from "@/trpc/client";
import {
  useQueryClient,
  useMutation,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { AgentIdViewHeader } from "../components/agent-id-view-header";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { VideoIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useConfirm } from "@/hooks/use-confirm";
import { useState } from "react";
import { UpdateAgentDialog } from "../components/update-agent-dialog";
interface Props {
  agentId: string;
}

export const AgentIdView = ({ agentId }: Props) => {
  const trpc = useTRPC();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [updateAgentDialogOpen, setUpdateAgentDialogOpen] = useState(false);
  const { data } = useSuspenseQuery(
    trpc.agents.getOne.queryOptions({ id: agentId })
  );
  const removeAgent = useMutation(
    trpc.agents.remove.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(
          trpc.agents.getMany.queryOptions({})
        );
        await queryClient.invalidateQueries(
          trpc.premium.getFreeUsage.queryOptions()
        );
        router.push("/agents");
      },
      onError: (error) => {
        toast.error(error.message);
      },
    })
  );

  const [RemoveConfirmation, confirmRemove] = useConfirm(
    "Are you sure?",
    `The following action will remove ${data.meetingCount} associated meetings`
  );

  const handleRemoveAgent = async () => {
    const ok = await confirmRemove();
    if (!ok) return;
    await removeAgent.mutateAsync({ id: agentId });
  };

  return (
    <>
      <RemoveConfirmation />
      <UpdateAgentDialog
        open={updateAgentDialogOpen}
        onOpenChange={setUpdateAgentDialogOpen}
        initialValues={data}
      />
      <div className="flex flex-1 flex-col gap-y-4 px-4 pt-6 pb-6 md:px-8 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-500">
        <AgentIdViewHeader
          agentId={agentId}
          agentName={data.name}
          onEdit={() => setUpdateAgentDialogOpen(true)}
          onRemove={handleRemoveAgent}
        />
        <div className="overflow-hidden rounded-3xl bg-card shadow-xl shadow-emerald-900/5 ring-1 ring-emerald-900/5 dark:ring-white/5">
          <div className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 px-6 py-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <GeneratedAvatar
                variant="botttsNeutral"
                seed={data.name}
                className="size-16 shrink-0 rounded-3xl bg-white/15 ring-2 ring-white/40"
              />
              <div className="min-w-0">
                <h2 className="truncate text-2xl font-bold tracking-tight text-white capitalize">{data.name}</h2>
                <p className="text-sm text-emerald-100/80">Your AI meeting teammate</p>
              </div>
              <Badge
                variant="outline"
                className="ml-auto flex items-center gap-x-1.5 rounded-full border-0 bg-white/15 px-3 py-1.5 font-semibold text-white ring-1 ring-white/25 [&>svg]:size-4"
              >
                <VideoIcon />
                {data.meetingCount} {data.meetingCount === 1 ? "meeting" : "meetings"}
              </Badge>
            </div>
          </div>
          <div className="flex flex-col gap-y-3 px-6 py-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">Instructions</p>
            <p className="rounded-2xl bg-emerald-50/80 px-5 py-4 leading-relaxed whitespace-pre-wrap ring-1 ring-emerald-600/10 dark:bg-emerald-500/5">{data.instructions}</p>
          </div>
        </div>
      </div>
    </>
  );
};
export const AgentIdViewLoading = () => {
  return (
    <LoadingState
      title="Loading agent"
      description="This may take a few seconds"
    />
  );
};

export const AgentIdViewError = () => {
  return (
    <ErrorState
      title="Error loading agent"
      description="Something went wrong"
    />
  );
}; 