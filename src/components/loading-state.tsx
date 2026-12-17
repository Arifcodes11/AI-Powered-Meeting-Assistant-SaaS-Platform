import { Loader2Icon } from "lucide-react";

interface Props {
  title: string;
  description: string;
}

export const LoadingState = ({ title, description }: Props) => {
  return (
    <div className="py-4 px-8 flex flex-1 items-center justify-center">
      <div className="flex w-full max-w-sm flex-col items-center justify-center gap-y-5 rounded-3xl bg-card p-10 shadow-xl shadow-emerald-900/5 ring-1 ring-emerald-900/5 motion-safe:animate-in motion-safe:fade-in duration-500 dark:ring-white/5">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 ring-1 ring-emerald-100 dark:bg-emerald-500/10 dark:ring-emerald-500/20">
          <Loader2Icon className="size-6 animate-spin text-emerald-600" />
        </span>
        <div className="flex flex-col gap-y-1.5 text-center">
          <h6 className="text-lg font-semibold tracking-tight">{title}</h6>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex w-full flex-col gap-2" aria-hidden>
          <div className="h-2.5 w-full animate-pulse rounded-full bg-emerald-100 dark:bg-emerald-500/15" />
          <div className="h-2.5 w-2/3 animate-pulse rounded-full bg-emerald-100 [animation-delay:150ms] dark:bg-emerald-500/15" />
        </div>
      </div>
    </div>
  );
};
