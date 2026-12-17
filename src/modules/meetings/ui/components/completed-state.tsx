"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useTRPC } from "@/trpc/client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Markdown from "react-markdown";
import { MeetingGetOne } from "../../types";
import {
  SparklesIcon,
  FileTextIcon,
  BookOpenTextIcon,
  FileVideoIcon,
  ClockFadingIcon,
  ListChecksIcon,
  ScaleIcon,
  MailIcon,
  CopyIcon,
  CheckIcon,
  UserIcon,
  CalendarIcon,
} from "lucide-react";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { format } from "date-fns";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatDuration } from "@/lib/utils";
import { ChatProvider } from "./chat-provider";
import { Transcript } from "./transcript";
interface Props {
  data: MeetingGetOne;
}

export const CompletedState = ({ data }: Props) => {
  const actionItems = data.actionItems ?? [];
  const decisions = data.decisions ?? [];
  const doneCount = actionItems.filter((item) => item.done).length;

  return (
    <div className="flex flex-col gap-y-4">
      <Tabs defaultValue="summary">
        <div className="bg-white rounded-lg border px-3">
          <ScrollArea>
            <TabsList className="p-0 bg-background justify-start rounded-none h-13">
              <TabsTrigger
                value="summary"
                className="text-muted-foreground rounded-none bg-background data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-accent-foreground h-full hover:text-accent-foreground"
              >
                <BookOpenTextIcon />
                Summary
              </TabsTrigger>
              <TabsTrigger
                value="action-items"
                className="text-muted-foreground rounded-none bg-background data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-accent-foreground h-full hover:text-accent-foreground"
              >
                <ListChecksIcon />
                Action Items
                {actionItems.length > 0 && (
                  <Badge
                    variant="secondary"
                    className="bg-emerald-500/15 text-emerald-800 border-emerald-800/10"
                  >
                    {doneCount}/{actionItems.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="decisions"
                className="text-muted-foreground rounded-none bg-background data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-accent-foreground h-full hover:text-accent-foreground"
              >
                <ScaleIcon />
                Decisions
                {decisions.length > 0 && (
                  <Badge
                    variant="secondary"
                    className="bg-emerald-500/15 text-emerald-800 border-emerald-800/10"
                  >
                    {decisions.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="follow-up"
                className="text-muted-foreground rounded-none bg-background data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-accent-foreground h-full hover:text-accent-foreground"
              >
                <MailIcon />
                Follow-up Email
              </TabsTrigger>
              <TabsTrigger
                value="transcript"
                className="text-muted-foreground rounded-none bg-background data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-accent-foreground h-full hover:text-accent-foreground"
              >
                <FileTextIcon />
                Transcript
              </TabsTrigger>
              <TabsTrigger
                value="recording"
                className="text-muted-foreground rounded-none bg-background data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-accent-foreground h-full hover:text-accent-foreground"
              >
                <FileVideoIcon />
                Recording
              </TabsTrigger>
              <TabsTrigger
                value="chat"
                className="text-muted-foreground rounded-none bg-background data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-accent-foreground h-full hover:text-accent-foreground"
              >
                <SparklesIcon />
                Ask AI
              </TabsTrigger>
            </TabsList>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
        <TabsContent value="chat">
         <ChatProvider meetingId={data.id} meetingName={data.name}/>
        </TabsContent>
        <TabsContent value="transcript">
          <Transcript meetingId={data.id}/>
        </TabsContent>
        <TabsContent value="recording">
          <div className="bg-white rounded-lg border px-4 py-5">
            <video
              src={data.recordingUrl!}
              className="w-full rounded-lg"
              controls
            />
          </div>
        </TabsContent>
        <TabsContent value="summary">
          <div className="bg-white rounded-lg border">
            <div className="px-4 py-5 gap-y-5 flex flex-col col-span-5">
              <h2 className="text-2xl font-medium capitalize">{data.name}</h2>
              <div className="flex gap-x-2 items-center">
                <Link
                  href={`/agents/${data.agent.id}`}
                  className="flex items-center gap-x-2 underline underline-offset-4 capitalize"
                >
                  <GeneratedAvatar
                    variant="botttsNeutral"
                    seed={data.agent.name}
                    className="size-5"
                  />
                  {data.agent.name}
                </Link>{" "}
                <p>{data.startedAt ? format(data.startedAt, "PPP") : " "}</p>
              </div>
              <div className="flex gap-x-2 item-center">
                <SparklesIcon className="size-4" />
                <p>General summary</p>
              </div>
              <Badge
                variant="outline"
                className="flex items-center gap-x-2 [&>svg]:size-4"
              >
                <ClockFadingIcon className="text-blue-700" />
                {data.duration ? formatDuration(data.duration) : "No duration"}
              </Badge>
              <div>
                <Markdown
                  components={{
                    h1: (props) => (
                      <h1 className="text-2xl font-medium mb-6" {...props} />
                    ),
                    h2: (props) => (
                      <h1 className="text-xl font-medium mb-6" {...props} />
                    ),
                    h3: (props) => (
                      <h1
                        className="text-lg
                                font-medium mb-6"
                        {...props}
                      />
                    ),
                    h4: (props) => (
                      <h1 className="text-base font-medium mb-6" {...props} />
                    ),
                    p: (props) => (
                      <p className="mb-6 leading-relaxed" {...props} />
                    ),
                    ul: (props) => (
                      <ul className="list-disc list-inside mb-6" {...props} />
                    ),
                    ol: (props) => (
                      <ol
                        className="list-decimal list-inside mb-6"
                        {...props}
                      />
                    ),
                    li: (props) => <li className="mb-1" {...props} />,
                    strong: (props) => (
                      <strong className="font-semibold " {...props} />
                    ),
                    code: (props) => (
                      <code
                        className="bg-gray-100 px-1 py-0.5 rounded"
                        {...props}
                      />
                    ),
                    blockquote: (props) => (
                      <blockquote
                        className="border-l-4 pl-4 italic my-4"
                        {...props}
                      />
                    ),
                  }}
                >
                  {data.summary}
                </Markdown>
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="action-items">
          <ActionItemsPanel data={data} />
        </TabsContent>
        <TabsContent value="decisions">
          <div className="bg-white rounded-lg border px-4 py-5">
            {decisions.length === 0 ? (
              <EmptyInsights
                title="No decisions captured"
                description="Decisions made in this meeting will appear here after AI processing."
              />
            ) : (
              <ul className="flex flex-col gap-y-3">
                {decisions.map((decision, index) => (
                  <li
                    key={`${index}-${decision}`}
                    className="flex items-start gap-x-3 rounded-lg border border-emerald-800/10 bg-emerald-500/5 px-4 py-3"
                  >
                    <ScaleIcon className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                    <span className="text-sm leading-relaxed">{decision}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </TabsContent>
        <TabsContent value="follow-up">
          <FollowUpEmailPanel email={data.followUpEmail} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

const EmptyInsights = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="flex flex-col items-center gap-y-1 py-10 text-center">
    <p className="font-medium">{title}</p>
    <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
  </div>
);

const ActionItemsPanel = ({ data }: Props) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const actionItems = data.actionItems ?? [];
  const doneCount = actionItems.filter((item) => item.done).length;

  const toggleActionItem = useMutation(
    trpc.meetings.toggleActionItem.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(
          trpc.meetings.getOne.queryOptions({ id: data.id })
        );
        await queryClient.invalidateQueries(
          trpc.meetings.getMany.queryOptions({})
        );
      },
      onError: (error) => toast.error(error.message),
    })
  );

  return (
    <div className="bg-white rounded-lg border px-4 py-5">
      {actionItems.length === 0 ? (
        <EmptyInsights
          title="No action items captured"
          description="Tasks agreed in this meeting will appear here after AI processing, ready to tick off."
        />
      ) : (
        <div className="flex flex-col gap-y-4">
          <div className="flex items-center gap-x-3">
            <p className="text-sm font-medium">
              {doneCount} of {actionItems.length} done
            </p>
            <div className="h-2 flex-1 rounded-full bg-emerald-500/15">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all"
                style={{
                  width: `${Math.round((doneCount / actionItems.length) * 100)}%`,
                }}
              />
            </div>
          </div>
          <ul className="flex flex-col gap-y-2">
            {actionItems.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-x-3 rounded-lg border px-4 py-3"
              >
                <Checkbox
                  checked={item.done}
                  disabled={toggleActionItem.isPending}
                  onCheckedChange={(checked) =>
                    toggleActionItem.mutate({
                      meetingId: data.id,
                      actionItemId: item.id,
                      done: checked === true,
                    })
                  }
                  aria-label={`Mark "${item.text}" as ${item.done ? "not done" : "done"}`}
                  className="mt-0.5"
                />
                <div className="flex flex-1 flex-col gap-y-1.5">
                  <span
                    className={cn(
                      "text-sm leading-relaxed",
                      item.done && "text-muted-foreground line-through"
                    )}
                  >
                    {item.text}
                  </span>
                  {(item.owner || item.dueDate) && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.owner && (
                        <Badge
                          variant="secondary"
                          className="bg-emerald-500/15 text-emerald-800 border-emerald-800/10"
                        >
                          <UserIcon className="size-3" />
                          {item.owner}
                        </Badge>
                      )}
                      {item.dueDate && (
                        <Badge variant="outline">
                          <CalendarIcon className="size-3" />
                          {item.dueDate}
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const FollowUpEmailPanel = ({ email }: { email: string | null }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Follow-up email copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy — select the text and copy manually");
    }
  };

  return (
    <div className="bg-white rounded-lg border px-4 py-5">
      {!email ? (
        <EmptyInsights
          title="No follow-up email yet"
          description="A ready-to-send recap email will be drafted here after AI processing."
        />
      ) : (
        <div className="flex flex-col gap-y-4">
          <div className="flex items-center justify-between gap-x-2">
            <p className="text-sm text-muted-foreground">
              Drafted from this meeting — review, copy, and send.
            </p>
            <Button
              type="button"
              size="sm"
              onClick={handleCopy}
              className="shrink-0"
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              {copied ? "Copied" : "Copy email"}
            </Button>
          </div>
          <pre className="whitespace-pre-wrap rounded-lg border border-emerald-800/10 bg-emerald-500/5 px-4 py-4 font-sans text-sm leading-relaxed">
            {email}
          </pre>
        </div>
      )}
    </div>
  );
};
