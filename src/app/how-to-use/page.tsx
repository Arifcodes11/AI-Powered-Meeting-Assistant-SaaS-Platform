import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  BarChart3Icon,
  BotIcon,
  CalendarPlusIcon,
  CaptionsIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  CopyIcon,
  DownloadIcon,
  KeyRoundIcon,
  LightbulbIcon,
  ListChecksIcon,
  MailIcon,
  MessagesSquareIcon,
  MicIcon,
  PhoneOffIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserPlusIcon,
  VideoIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "How to use Meetzo — Step-by-step guide",
  description:
    "Create an account, add an AI agent, start a video call, and get transcripts, summaries, action items and meeting Q&A — a simple step-by-step guide to Meetzo.",
};

const templates = [
  "Interviewer",
  "Sales Coach",
  "Standup Host",
  "Tutor",
  "Brainstorm Partner",
];

const tips = [
  {
    title: "Pick a quiet room",
    text: "Less background noise means a cleaner transcript and a sharper summary.",
  },
  {
    title: "Chrome works best",
    text: "Meetzo's video call, camera and microphone permissions are smoothest in Chrome.",
  },
  {
    title: "Give it a few minutes",
    text: "After you leave, the transcript and AI summary take a short while to process.",
  },
  {
    title: "Search by summary",
    text: "Meeting search matches summaries too — try a keyword from what was discussed.",
  },
];

const faqs = [
  {
    q: "Is Meetzo free to use?",
    a: "Yes. Video calls, recording, transcription, Gemini summaries, action items, decisions, follow-up email and meeting Q&A all run on free tiers. The only paid piece is the optional live talking voice agent (see the note above).",
  },
  {
    q: "Do I need to install anything?",
    a: "No. Meetzo runs fully in your browser. Just allow camera and microphone access when the call starts — Chrome is recommended.",
  },
  {
    q: "How long until my summary is ready?",
    a: "Usually a few minutes after the call ends. The meeting shows a processing state while the transcript is turned into a summary, action items and decisions.",
  },
  {
    q: "Can other people join my meeting?",
    a: "Yes — open the meeting and use Copy invite to share the join link, or Add to calendar to download an .ics file you can send with a calendar invite.",
  },
  {
    q: "Can I ask questions about a past meeting?",
    a: "Yes. Open any completed meeting and use the Ask AI chat — answers come from that meeting's transcript, powered by Gemini.",
  },
];

function MockHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: typeof VideoIcon;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-green-100 bg-white px-4 py-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm shadow-green-600/30">
        <Icon className="size-4.5" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-green-950">{title}</span>
        <span className="block text-xs text-muted-foreground">{subtitle}</span>
      </span>
    </div>
  );
}

function StepShell({
  number,
  icon: Icon,
  title,
  children,
  mock,
}: {
  number: number;
  icon: typeof VideoIcon;
  title: string;
  children: React.ReactNode;
  mock: React.ReactNode;
}) {
  return (
    <li className="relative grid items-start gap-6 md:grid-cols-2 md:gap-10">
      <div>
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 text-white shadow-md shadow-green-600/30">
            <Icon className="size-5.5" />
          </span>
          <p className="text-xs font-bold tracking-widest text-green-700 uppercase">
            Step {number}
          </p>
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl">
          {title}
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
      <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-green-900/5 ring-1 ring-green-100 transition-transform duration-300 hover:-translate-y-1">
        {mock}
      </div>
    </li>
  );
}

export default function HowToUsePage() {
  return (
    <div className="min-h-svh bg-white text-green-950">
      {/* Mini nav */}
      <header className="sticky top-0 z-50 border-b border-green-100/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Meetzo home">
            <Logo size={36} />
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-green-950/80 md:flex">
            <Link href="/" className="transition-colors hover:text-green-700">
              Home
            </Link>
            <a href="#steps" className="transition-colors hover:text-green-700">
              Steps
            </a>
            <a href="#tips" className="transition-colors hover:text-green-700">
              Tips
            </a>
            <a href="#faq" className="transition-colors hover:text-green-700">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="ghost"
              className="text-green-900 hover:bg-green-50 hover:text-green-800"
            >
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button
              asChild
              className="rounded-full bg-green-600 px-5 text-white shadow-sm shadow-green-600/25 hover:bg-green-700"
            >
              <Link href="/sign-up">
                Get started <ArrowRightIcon />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-green-50 via-white to-white"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-green-200/40 blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-20">
            <p className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1.5 text-xs font-semibold text-green-800 ring-1 ring-green-200 duration-700">
              <SparklesIcon className="size-3.5" />
              Five minutes from sign-up to summary
            </p>
            <h1 className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance duration-700 sm:text-5xl">
              How to use <span className="text-green-600">Meetzo</span>
            </h1>
            <p className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 mx-auto mt-5 max-w-2xl text-base text-pretty text-muted-foreground duration-700 sm:text-lg">
              Create an account, add an AI agent, start the call — Meetzo records,
              transcribes and summarises everything for you. Here is the whole flow,
              step by step.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section id="steps" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14">
          <ol className="space-y-16 sm:space-y-20">
            <StepShell
              number={1}
              icon={UserPlusIcon}
              title="Create your account — or try the demo"
              mock={
                <>
                  <MockHeader
                    icon={KeyRoundIcon}
                    title="Welcome to Meetzo"
                    subtitle="Sign in to your workspace"
                  />
                  <div className="space-y-3 bg-green-50/60 p-4">
                    <div className="rounded-2xl bg-white p-4 ring-1 ring-green-100">
                      <p className="text-xs font-semibold tracking-wide text-green-800 uppercase">
                        Demo login — look around instantly
                      </p>
                      <p className="mt-2 font-mono text-sm text-green-950">demo@meetai.app</p>
                      <p className="font-mono text-sm text-green-950">Demo@12345</p>
                    </div>
                    <p className="flex items-start gap-2 px-1 text-xs leading-relaxed text-muted-foreground">
                      <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-green-600" />
                      The demo is shared, so create your own free account for private
                      meetings.
                    </p>
                    <span className="flex h-10 items-center justify-center rounded-full bg-green-600 text-sm font-semibold text-white">
                      Sign in
                    </span>
                  </div>
                </>
              }
            >
              <p>
                Tap <strong className="text-green-950">Get started</strong> and sign up
                with your email and a password — it takes under a minute, no card
                needed.
              </p>
              <p>
                Just exploring? Use the demo login in the card to see a ready-made
                workspace with an agent and a meeting already set up.
              </p>
            </StepShell>

            <StepShell
              number={2}
              icon={BotIcon}
              title="Create your AI agent"
              mock={
                <>
                  <MockHeader
                    icon={BotIcon}
                    title="New agent"
                    subtitle="Pick a template or start blank"
                  />
                  <div className="space-y-3 bg-green-50/60 p-4">
                    <div className="flex flex-wrap gap-2">
                      {templates.map((t, i) => (
                        <span
                          key={t}
                          className={
                            i === 0
                              ? "rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm shadow-green-600/25"
                              : "rounded-full bg-white px-3 py-1.5 text-xs font-medium text-green-900 ring-1 ring-green-200"
                          }
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="rounded-2xl bg-white p-4 ring-1 ring-green-100">
                      <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        Instructions
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-green-950">
                        &ldquo;You are a professional interviewer. Ask one clear question
                        at a time and follow up on vague answers…&rdquo;
                      </p>
                    </div>
                  </div>
                </>
              }
            >
              <p>
                Go to <strong className="text-green-950">Agents → New agent</strong>.
                Pick a one-click template — Interviewer, Sales Coach, Standup Host,
                Tutor or Brainstorm Partner — and the name and instructions fill in for
                you.
              </p>
              <p>
                Edit the instructions to match your style, or write your own from
                scratch. This is the personality your AI brings to the meeting.
              </p>
            </StepShell>

            <StepShell
              number={3}
              icon={CalendarPlusIcon}
              title="Create a meeting and invite people"
              mock={
                <>
                  <MockHeader
                    icon={CalendarPlusIcon}
                    title="Demo Meeting"
                    subtitle="Upcoming · with Demo Assistant"
                  />
                  <div className="space-y-3 bg-green-50/60 p-4">
                    <span className="flex h-11 items-center justify-center gap-2 rounded-full bg-green-600 text-sm font-semibold text-white shadow-md shadow-green-600/25">
                      <VideoIcon className="size-4.5" /> Start meeting
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <span className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-white text-sm font-medium text-green-900 ring-1 ring-green-200">
                        <CopyIcon className="size-4 text-green-700" /> Copy invite
                      </span>
                      <span className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-white text-sm font-medium text-green-900 ring-1 ring-green-200">
                        <CalendarPlusIcon className="size-4 text-green-700" /> Add to calendar
                      </span>
                    </div>
                    <p className="px-1 text-xs leading-relaxed text-muted-foreground">
                      Copy invite shares the join link. Add to calendar downloads an
                      .ics file for Google/Outlook Calendar.
                    </p>
                  </div>
                </>
              }
            >
              <p>
                Go to <strong className="text-green-950">Meetings → New meeting</strong>,
                give it a name and choose your agent.
              </p>
              <p>
                Before it starts, use <strong className="text-green-950">Copy invite</strong>{" "}
                to share the join link with anyone, or{" "}
                <strong className="text-green-950">Add to calendar</strong> to drop it
                into your calendar.
              </p>
            </StepShell>

            <StepShell
              number={4}
              icon={VideoIcon}
              title="Start the call — everything is automatic"
              mock={
                <>
                  <MockHeader
                    icon={VideoIcon}
                    title="Product Sync"
                    subtitle="AI agent listening · captions on"
                  />
                  <div className="bg-green-950 p-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700">
                        <span className="flex size-12 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white ring-2 ring-white/40">
                          AR
                        </span>
                        <span className="rounded-full bg-black/35 px-2 py-0.5 text-[11px] font-medium text-white">
                          Arif
                        </span>
                      </div>
                      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-900">
                        <span className="flex size-12 items-center justify-center rounded-full bg-white/20 text-white ring-2 ring-white/40">
                          <BotIcon className="size-6" />
                        </span>
                        <span className="flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 text-[11px] font-medium text-white">
                          <SparklesIcon className="size-3 text-green-300" /> Demo Assistant
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs text-green-50">
                      <CaptionsIcon className="size-4 shrink-0 text-green-300" />
                      &ldquo;Let&apos;s lock the launch date for Friday.&rdquo;
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-full bg-white/15 text-white">
                        <MicIcon className="size-4.5" />
                      </span>
                      <span className="flex size-10 items-center justify-center rounded-full bg-white/15 text-white">
                        <VideoIcon className="size-4.5" />
                      </span>
                      <span className="flex h-10 items-center gap-2 rounded-full bg-red-500 px-4 text-sm font-medium text-white">
                        <PhoneOffIcon className="size-4" /> Leave
                      </span>
                    </div>
                  </div>
                </>
              }
            >
              <p>
                Open the meeting and tap{" "}
                <strong className="text-green-950">Start meeting</strong>. Allow camera
                and microphone access when your browser asks.
              </p>
              <p>
                Recording, live captions and transcription switch on automatically —
                just speak clearly. When you are done,{" "}
                <strong className="text-green-950">leave the call</strong> and Meetzo
                takes it from there.
              </p>
            </StepShell>

            <StepShell
              number={5}
              icon={SparklesIcon}
              title="After the call: your meeting, remembered"
              mock={
                <>
                  <MockHeader
                    icon={SparklesIcon}
                    title="AI summary"
                    subtitle="Ready a few minutes after the call"
                  />
                  <div className="space-y-3 bg-green-50/60 p-4">
                    <div className="rounded-2xl bg-white p-4 ring-1 ring-green-100">
                      <ul className="space-y-1.5 text-sm text-green-950">
                        {[
                          "Launch date locked for Friday",
                          "Owners assigned for every task",
                        ].map((item) => (
                          <li key={item} className="flex gap-2">
                            <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-green-600" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 text-xs font-medium text-green-900">
                      {[
                        { icon: ListChecksIcon, label: "Action items" },
                        { icon: MailIcon, label: "Follow-up email" },
                        { icon: BarChart3Icon, label: "Talk-time" },
                        { icon: DownloadIcon, label: "Download report" },
                      ].map((chip) => (
                        <span
                          key={chip.label}
                          className="flex items-center gap-1.5 rounded-full bg-white px-3 py-2 ring-1 ring-green-200"
                        >
                          <chip.icon className="size-3.5 text-green-700" /> {chip.label}
                        </span>
                      ))}
                    </div>
                    <p className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm text-muted-foreground ring-1 ring-green-100">
                      <SearchIcon className="size-4 text-green-700" />
                      Ask about this meeting…
                    </p>
                  </div>
                </>
              }
            >
              <p>
                The meeting shows <strong className="text-green-950">processing</strong>{" "}
                for a few minutes, then everything lands on one page: the Gemini{" "}
                <strong className="text-green-950">summary</strong>,{" "}
                <strong className="text-green-950">action items</strong> you can check
                off, the <strong className="text-green-950">decisions</strong> log, and
                a ready-to-copy <strong className="text-green-950">follow-up email</strong>.
              </p>
              <p>
                Search the transcript, see{" "}
                <strong className="text-green-950">talk-time analytics</strong> per
                speaker, <strong className="text-green-950">download the report</strong>,
                or open <strong className="text-green-950">Ask AI</strong> chat and
                question the meeting like a teammate.
              </p>
            </StepShell>
          </ol>
        </section>

        {/* Tips */}
        <section id="tips" className="scroll-mt-20 bg-green-50/70">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1.5 text-xs font-semibold text-green-800 ring-1 ring-green-200">
                <LightbulbIcon className="size-3.5" /> Tips
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Get the best out of every meeting
              </h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {tips.map((tip) => (
                <article
                  key={tip.title}
                  className="rounded-3xl bg-white p-6 ring-1 ring-green-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-600/10"
                >
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                    <LightbulbIcon className="size-5.5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{tip.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {tip.text}
                  </p>
                </article>
              ))}
            </div>
            <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-3xl bg-white p-6 ring-1 ring-green-200">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-green-600 text-white">
                <MessagesSquareIcon className="size-5.5" />
              </span>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <strong className="text-green-950">One honest note:</strong> the AI
                agent <em>talking live inside the call</em> needs a paid OpenAI key, so
                it is off in the free setup. Everything else — video, recording,
                captions, transcript, summaries, action items and Q&amp;A — works free.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-3xl bg-white ring-1 ring-green-100 open:shadow-lg open:shadow-green-600/5 open:ring-green-200"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-green-950 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDownIcon className="size-5 shrink-0 text-green-700 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-800 via-green-900 to-green-950 px-6 py-14 text-center shadow-2xl shadow-green-900/20 sm:px-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-green-400/25 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,#ffffff_1px,transparent_0)] [background-size:26px_26px]"
            />
            <div className="relative">
              <Logo size={52} tone="light" className="justify-center" textClassName="text-2xl" />
              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
                Ready for your first meeting?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-green-100/85">
                Create your free account, add an agent, and let Meetzo remember
                everything.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-white px-7 text-base font-semibold text-green-900 shadow-lg hover:bg-green-50"
                >
                  <Link href="/sign-up">
                    Get started free <ArrowRightIcon />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/40 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/sign-in">Try the demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-green-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <Logo size={28} textClassName="text-base" />
          <p>AI-powered video meetings, transcripts and summaries.</p>
          <div className="flex gap-6 font-medium">
            <Link href="/" className="transition-colors hover:text-green-700">
              Home
            </Link>
            <Link href="/sign-in" className="transition-colors hover:text-green-700">
              Sign in
            </Link>
            <Link href="/sign-up" className="transition-colors hover:text-green-700">
              Get started
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
