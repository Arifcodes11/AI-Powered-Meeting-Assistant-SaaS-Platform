"use client";

import { EmptyState } from "@/components/empty-state";
import Link from "next/link";
import { CalendarPlusIcon, CopyIcon, VideoIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface Props {
  meetingId: string;
  meetingName?: string;
  agentName?: string;
}

const escapeIcsText = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");

const toIcsDate = (date: Date) =>
  date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

export const UpcomingState = ({
  meetingId,
  meetingName = "Meetzo meeting",
  agentName,
}: Props) => {
  const joinUrl = () => `${window.location.origin}/call/${meetingId}`;

  const handleCopyInvite = async () => {
    const invite = [
      `You're invited to "${meetingName}" on Meetzo.`,
      agentName ? `AI agent: ${agentName}` : null,
      `Join here: ${joinUrl()}`,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(invite);
      toast.success("Invite copied — paste it anywhere to share");
    } catch {
      toast.error("Could not copy the invite");
    }
  };

  const handleAddToCalendar = () => {
    // Meetings have no scheduled-time field yet, so default to one hour
    // from now for one hour; the user can move it in their calendar app.
    const start = new Date(Date.now() + 60 * 60 * 1000);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const description = [
      agentName ? `AI agent: ${agentName}` : null,
      `Join on Meetzo: ${joinUrl()}`,
    ]
      .filter(Boolean)
      .join("\n");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Meetzo//Meeting Invite//EN",
      "BEGIN:VEVENT",
      `UID:${meetingId}@meetzo`,
      `DTSTAMP:${toIcsDate(new Date())}`,
      `DTSTART:${toIcsDate(start)}`,
      `DTEND:${toIcsDate(end)}`,
      `SUMMARY:${escapeIcsText(meetingName)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      `URL:${joinUrl()}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(
      new Blob([ics], { type: "text/calendar;charset=utf-8" })
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `${meetingName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "meeting"}.ics`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Calendar file downloaded (starts in 1 hour — move it as needed)");
  };

  return (
    <div className="flex flex-col gap-y-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-500">
      <EmptyState
        image="/upcoming.svg"
        title="Not started yet"
        description="Once you start this meeting, a summary will appear here"
      />
      <div className="flex w-full flex-col-reverse items-center justify-center gap-2 lg:flex-row">
        <Button
          type="button"
          variant="outline"
          onClick={handleCopyInvite}
          className="h-12 w-full rounded-full px-6 text-base font-medium lg:w-auto"
        >
          <CopyIcon />
          Copy invite
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleAddToCalendar}
          className="h-12 w-full rounded-full px-6 text-base font-medium lg:w-auto"
        >
          <CalendarPlusIcon />
          Add to calendar
        </Button>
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
