import { EmptyState } from "@/components/empty-state";

export const CancelledState = () => {
  return (
    <div className="flex flex-col gap-y-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-500">
      <EmptyState
        image="/cancelled.svg"
        title="Meeting cancelled"
        description="This meeting was cancelled, so there is no summary to show."
      />
    </div>
  );
};
