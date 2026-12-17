import { EmptyState } from "@/components/empty-state";

export const ProcessingState = () => {
  return (
    <div className="flex flex-col gap-y-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-500">
      <EmptyState
        image="/processing.svg"
        title="Meeting completed"
        description="This meeting has ended. Meetzo is writing your summary, action items and follow-up email."
      />
    </div>
  );
};
