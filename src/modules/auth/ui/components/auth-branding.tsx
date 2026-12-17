import { BotIcon, FileTextIcon, MessagesSquareIcon, SparklesIcon } from "lucide-react";
import { Logo } from "@/components/logo";

const bullets = [
  {
    icon: BotIcon,
    title: "AI agents in your calls",
    text: "Create custom agents that join your meetings with their own instructions.",
  },
  {
    icon: FileTextIcon,
    title: "Transcripts & smart summaries",
    text: "Every call becomes a searchable transcript with a clear summary.",
  },
  {
    icon: MessagesSquareIcon,
    title: "Ask your meetings anything",
    text: "Chat with past meetings and get answers powered by Gemini.",
  },
];

interface AuthBrandingProps {
  headline: string;
  subcopy: string;
}

/** Deep-green branding panel shown beside the auth form on large screens. */
export const AuthBranding = ({ headline, subcopy }: AuthBrandingProps) => (
  <div className="relative hidden overflow-hidden bg-gradient-to-br from-green-800 via-green-900 to-green-950 lg:flex lg:flex-col lg:justify-between lg:p-10">
    {/* decorative glows + dot pattern */}
    <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-green-400/25 blur-3xl" />
    <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-emerald-300/15 blur-3xl" />
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_1px_1px,#ffffff_1px,transparent_0)] [background-size:26px_26px]"
    />
    <div className="relative">
      <Logo size={44} tone="light" textClassName="text-2xl" />
    </div>
    <div className="relative space-y-8">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-green-100 ring-1 ring-white/20">
          <SparklesIcon className="size-3.5" />
          AI summaries &amp; Q&amp;A powered by Gemini
        </p>
        <h2 className="text-3xl leading-tight font-bold text-balance text-white xl:text-4xl">
          {headline}
        </h2>
        <p className="max-w-md text-base text-pretty text-green-100/85">{subcopy}</p>
      </div>
      <ul className="space-y-5">
        {bullets.map((b) => (
          <li key={b.title} className="flex gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-green-200 ring-1 ring-white/15">
              <b.icon className="size-5" />
            </span>
            <span>
              <span className="block font-semibold text-white">{b.title}</span>
              <span className="block text-sm text-green-100/80">{b.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
    <p className="relative text-sm text-green-100/60">
      Video calls, transcripts, recordings and summaries — in one place.
    </p>
  </div>
);

/** Compact logo header shown above the auth form on small screens. */
export const AuthMobileHeader = () => (
  <div className="flex flex-col items-center gap-2 lg:hidden">
    <Logo size={40} textClassName="text-2xl" />
    <p className="text-sm text-muted-foreground">Your AI meeting assistant</p>
  </div>
);
