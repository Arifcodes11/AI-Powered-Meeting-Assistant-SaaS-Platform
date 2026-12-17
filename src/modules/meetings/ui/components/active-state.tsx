import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { VideoIcon } from "lucide-react";
import Link from "next/link"

interface Props {
  meetingId: string;
}

export const ActiveState = ({ meetingId }: Props) => {
  return (
    <div className="flex flex-col gap-y-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-500">
      <EmptyState
        image="/upcoming.svg"
        title="Meeting is active"
        description="This meeting is live right now. It will end once all participants have left."
      />
      <div className="flex flex-col-reverse lg:flex-row lg:justify-center items-center gap-2 w-full">
        <Button asChild className="h-12 w-full rounded-full px-7 text-base font-semibold shadow-lg shadow-emerald-600/25 transition-transform motion-safe:hover:scale-[1.03] motion-safe:active:scale-95 lg:w-auto">
          <Link href={`/call/${meetingId}`}>
            <VideoIcon />
            Join meeting
          </Link>
        </Button>
      </div>
    </div>
  );
};
