import { AlertCircleIcon } from "lucide-react";

interface Props {
  title: string;
  description: string;
}

export const ErrorState = ({ title, description }: Props) => {
  return (
    <div className="py-4 px-8 flex flex-1 items-center justify-center">
      <div className="flex w-full max-w-sm flex-col items-center justify-center gap-y-5 rounded-3xl bg-card p-10 shadow-xl shadow-emerald-900/5 ring-1 ring-emerald-900/5 motion-safe:animate-in motion-safe:fade-in duration-500 dark:ring-white/5">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-red-50 ring-1 ring-red-100 dark:bg-red-500/10 dark:ring-red-500/20">
          <AlertCircleIcon className="size-6 text-red-500" />
        </span>
        <div className="flex flex-col gap-y-1.5 text-center">
          <h6 className="text-lg font-semibold tracking-tight">{title}</h6>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
};
