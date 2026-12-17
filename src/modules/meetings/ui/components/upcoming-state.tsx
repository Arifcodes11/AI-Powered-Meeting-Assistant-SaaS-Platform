import { EmptyState } from "@/components/empty-state";
import Link from "next/link";
import { VideoIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  meetingId: string;
}

export const UpcomingState = ({
  meetingId,
}: Props) => {
  return (
    <div className="flex flex-col gap-y-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-500">
      <EmptyState
        image="/upcoming.svg"
        title="Not started yet"
        description="Once you start this meeting, a summary will appear here"
      />
      <div className="flex w-full flex-col-reverse items-center justify-center gap-2 lg:flex-row">
        <Button asChild className="h-12 w-full rounded-full px-7 text-base font-semibold shadow-lg shadow-emerald-600/25 transition-transform motion-safe:hover:scale-[1.03] motion-safe:active:scale-95 lg:w-auto">
          <Link href={`/call/${meetingId}`}>
            <VideoIcon />
            Start meeting
          </Link>
        </Button>
      </div>
    </div>
  );
};
