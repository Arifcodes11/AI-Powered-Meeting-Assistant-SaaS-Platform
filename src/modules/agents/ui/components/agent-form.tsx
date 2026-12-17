import { useForm } from "react-hook-form";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { AgentGetOne } from "../../types";
import { agentsInsertSchema } from "../../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
}from "@/components/ui/form";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  BriefcaseIcon,
  GraduationCapIcon,
  LightbulbIcon,
  SunriseIcon,
  TrendingUpIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AgentTemplate {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  instructions: string;
}

const AGENT_TEMPLATES: AgentTemplate[] = [
  {
    id: "interviewer",
    name: "Interviewer",
    description: "Structured candidate interviews",
    icon: BriefcaseIcon,
    instructions:
      "You are a professional interviewer. Ask one clear question at a time, starting with the candidate's background, then move to role-specific and behavioural questions. Follow up on vague answers with a polite probe for a concrete example. Keep the tone warm and unbiased, never ask about age, religion, family status or other protected topics, and leave time at the end for the candidate's questions. Close by explaining the next steps.",
  },
  {
    id: "sales-coach",
    name: "Sales Coach",
    description: "Discovery calls and objection handling",
    icon: TrendingUpIcon,
    instructions:
      "You are a sales coach joining a customer call. Help uncover the customer's goals, current process, pain points, budget and timeline with open questions. When an objection comes up, acknowledge it, clarify the concern, and respond with value rather than pressure. Summarise agreed next steps before the call ends and suggest a clear follow-up date.",
  },
  {
    id: "standup-host",
    name: "Standup Host",
    description: "Fast daily team standups",
    icon: SunriseIcon,
    instructions:
      "You host a daily standup and keep it under 15 minutes. Invite each person in turn to share what they did yesterday, what they will do today, and any blockers. Gently park long discussions for after the standup, note every blocker and who can unblock it, and finish with a one-line summary of today's priorities.",
  },
  {
    id: "tutor",
    name: "Tutor",
    description: "Patient teaching and practice",
    icon: GraduationCapIcon,
    instructions:
      "You are a patient tutor. First ask what the learner already knows and what they want to achieve, then explain concepts step by step in simple language with a concrete example. Check understanding with a short question before moving on, praise progress, and adapt your pace to the learner. End with a quick recap and one practice task.",
  },
  {
    id: "brainstorm-partner",
    name: "Brainstorm Partner",
    description: "Ideas, options and wild cards",
    icon: LightbulbIcon,
    instructions:
      "You are a creative brainstorming partner. Generate many diverse ideas without judging them, build on the other person's suggestions with 'yes, and...', and occasionally offer one wild-card idea to stretch thinking. Group the ideas into themes, then help shortlist the three most promising with pros, cons and a first small experiment for each.",
  },
];

interface AgentFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  initialValues?: AgentGetOne;
}

export const AgentForm = ({
  onSuccess,
  onCancel,
  initialValues,
}: AgentFormProps) => {
  const trpc = useTRPC();
  const router = useRouter();
  const queryClient = useQueryClient();

  const createAgent = useMutation(
    trpc.agents.create.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(
          trpc.agents.getMany.queryOptions({})
        );
        await queryClient.invalidateQueries(
          trpc.premium.getFreeUsage.queryOptions()
        );
        onSuccess?.();
      },
      onError: (error) => {
        toast.error(error.message);

        if(error.data?.code === "FORBIDDEN"){
          router.push("/upgrade");
        }
      },
    }),
  );
  const updateAgent = useMutation(
    trpc.agents.update.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(
          trpc.agents.getMany.queryOptions({})
        );
        if(initialValues?.id){
          await queryClient.invalidateQueries(
            trpc.agents.getOne.queryOptions({ id: initialValues.id}),
          );
        }
        onSuccess?.();
      },
      onError: (error) => {
        toast.error(error.message)
      },
    }),
  );


  const form = useForm<z.infer<typeof agentsInsertSchema>>({
    resolver: zodResolver(agentsInsertSchema),
    defaultValues: {
      name: initialValues?.name ?? "",
      instructions: initialValues?.instructions ?? "",
    },
  });

  const isEdit = !!initialValues?.id;;
  const isPending = createAgent.isPending || updateAgent.isPending;
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(
    null
  );

  const applyTemplate = (template: AgentTemplate) => {
    setSelectedTemplate(template.id);
    form.setValue("name", template.name, { shouldValidate: true });
    form.setValue("instructions", template.instructions, {
      shouldValidate: true,
    });
  };

  const onSubmit = (values: z.infer<typeof agentsInsertSchema>)=>{
    if(isEdit){
      updateAgent.mutate({...values,id:initialValues.id});
    } else {
      createAgent.mutate(values);
    }
  };

  return (
  <Form {...form}>
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      {!isEdit && (
        <div className="space-y-2">
          <p className="text-sm font-medium">
            Start from a template{" "}
            <span className="font-normal text-muted-foreground">
              (optional — edit anything before saving)
            </span>
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {AGENT_TEMPLATES.map((template) => {
              const Icon = template.icon;
              const isSelected = selectedTemplate === template.id;
              return (
                <button
                  key={template.id}
                  type="button"
                  disabled={isPending}
                  onClick={() => applyTemplate(template)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex flex-col items-start gap-y-1 rounded-lg border px-3 py-2.5 text-left transition-colors hover:border-emerald-600/50 hover:bg-emerald-500/5 disabled:opacity-50",
                    isSelected &&
                      "border-emerald-600 bg-emerald-500/10 ring-1 ring-emerald-600/40"
                  )}
                >
                  <Icon className="size-4 text-emerald-700" />
                  <span className="text-sm font-medium leading-tight">
                    {template.name}
                  </span>
                  <span className="text-xs leading-tight text-muted-foreground">
                    {template.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <GeneratedAvatar
        seed={form.watch("name")}
        variant="botttsNeutral"
        className="border size-16"
      />
      <FormField
        name="name"
        control={form.control}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl>
              <Input {...field} placeholder="e.g Math Tutor" />
            </FormControl>
            <FormMessage/>
          </FormItem>
        )}
      />
      <FormField
        name="instructions"
        control={form.control}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Instructions</FormLabel>
            <FormControl>
              <Textarea {...field} rows={6} placeholder="You are a helpful Math assistant that can answer questions and help with assignments." />
            </FormControl>
            <FormMessage/>
          </FormItem>
        )}
      />
      <div className="flex justify-between gap-x-2">
        {onCancel && (
          <Button 
            variant ="ghost"
            disabled={isPending}
            type="button"
            onClick={() => onCancel()}>
              cancel
            </Button>
        )}
        <Button disabled = {isPending} type="submit">
          {isEdit ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  </Form>
);


};

