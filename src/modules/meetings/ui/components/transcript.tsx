import { useState } from "react";
import { format } from "date-fns";
import { ChartColumnIcon, SearchIcon } from "lucide-react";
import Highlighter from "react-highlight-words";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/client";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { generateAvatarUri } from "@/lib/avatar";


const formatTalkTime = (seconds: number) => {
  const total = Math.round(seconds);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

// Stream transcript timestamps are millisecond offsets from the call start.
const computeTalkTime = (
  items: { text: string; start_ts: number; stop_ts: number; user: { name: string } }[]
) => {
  const bySpeaker = new Map<string, { seconds: number; words: number }>();
  for (const item of items) {
    const entry = bySpeaker.get(item.user.name) ?? { seconds: 0, words: 0 };
    if (Number.isFinite(item.start_ts) && Number.isFinite(item.stop_ts) && item.stop_ts > item.start_ts) {
      entry.seconds += (item.stop_ts - item.start_ts) / 1000;
    }
    entry.words += item.text.trim().split(/\s+/).filter(Boolean).length;
    bySpeaker.set(item.user.name, entry);
  }
  const totalSeconds = [...bySpeaker.values()].reduce((sum, e) => sum + e.seconds, 0);
  const totalWords = [...bySpeaker.values()].reduce((sum, e) => sum + e.words, 0);
  const byWords = totalSeconds <= 0;
  const total = byWords ? totalWords : totalSeconds;
  if (total <= 0) return null;
  const speakers = [...bySpeaker.entries()]
    .map(([name, e]) => ({
      name,
      seconds: e.seconds,
      words: e.words,
      share: ((byWords ? e.words : e.seconds) / total) * 100,
    }))
    .sort((a, b) => b.share - a.share);
  return { byWords, speakers };
};

interface Props {
  meetingId: string;
}

export const Transcript = ({ meetingId }: Props) => {
  const trpc = useTRPC();
  const { data } = useQuery(
    trpc.meetings.getTranscript.queryOptions({ id: meetingId })
  );

  const [searchQuery, setSearchQuery] = useState("");
  const talkTime = data?.length ? computeTalkTime(data) : null;
  const filteredData = (data ?? []).filter((item) =>
    item.text.toString().toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg border px-4 py-5 flex flex-col gap-y-4 w-full">
      <p className="text-sm font-medium">Transcript</p>
      {talkTime && (
        <div className="rounded-2xl bg-emerald-50/80 px-4 py-3 ring-1 ring-emerald-600/10 dark:bg-emerald-500/5">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            <ChartColumnIcon className="size-3.5" />
            Talk time{talkTime.byWords ? " (by words spoken)" : ""}
          </p>
          <ul className="mt-2.5 flex flex-col gap-y-2">
            {talkTime.speakers.map((speaker) => (
              <li key={speaker.name} className="flex items-center gap-x-3 text-sm">
                <span className="w-32 shrink-0 truncate font-medium capitalize">{speaker.name}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-emerald-500/15">
                  <span
                    className="block h-full rounded-full bg-emerald-600 transition-all"
                    style={{ width: `${Math.max(speaker.share, 2)}%` }}
                  />
                </span>
                <span className="w-24 shrink-0 text-right text-xs text-muted-foreground">
                  {talkTime.byWords
                    ? `${speaker.words} words`
                    : formatTalkTime(speaker.seconds)}{" "}
                  · {Math.round(speaker.share)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="relative">
        <Input
          placeholder="Search Transcript"
          className="pl-7 h-9 w-[240px]"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <SearchIcon className="absolute left-2 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
      </div>
      <ScrollArea>
        <div className="flex flex-col gap-y-4">
          {filteredData.map((item) => {
            return (
              <div
                key={item.start_ts}
                className="flex flex-col gap-y-2 hover:bg-muted p-4 rounded-md border"
              >
                <div className="flex gap-x-2 items-center">
                  <Avatar className="size-6">
                    <AvatarImage
                      src={
                        item.user.image ??
                        generateAvatarUri({
                          seed: item.user.name,
                          variant: "initials",
                        })
                      }
                      alt="User Avatar"
                    />
                  </Avatar>
                  <p className="text-sm font-medium">{item.user.name}</p>
                  <p className="text-sm text-blue-500 front-medium">
                    {format(new Date(0, 0, 0, 0, 0, 0, item.start_ts), "mm:ss")}
                  </p>
                </div>
                <Highlighter
                  className="text-sm text-neutral-700"
                  highlightClassName="bg-yellow-200"
                  searchWords={[searchQuery]}
                  autoEscape={true}
                  textToHighlight={item.text}
                />
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};
