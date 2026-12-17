import Link from "next/link";
import {
  ArrowRightIcon,
  BotIcon,
  CaptionsIcon,
  CheckCircle2Icon,
  FileTextIcon,
  HistoryIcon,
  MicIcon,
  PhoneOffIcon,
  PlayCircleIcon,
  SearchIcon,
  SparklesIcon,
  VideoIcon,
  MessagesSquareIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

const features = [
  {
    icon: BotIcon,
    title: "AI agents in your calls",
    text: "Create custom agents with their own instructions and invite them into your meetings.",
  },
  {
    icon: CaptionsIcon,
    title: "Live transcription",
    text: "Every word is captured as it is spoken, so nothing important slips away.",
  },
  {
    icon: FileTextIcon,
    title: "Smart summaries",
    text: "When the call ends, Gemini turns the transcript into a clear, readable summary.",
  },
  {
    icon: MessagesSquareIcon,
    title: "Meeting Q&A chat",
    text: "Ask questions about any past meeting and get answers from its transcript, powered by Gemini.",
  },
  {
    icon: PlayCircleIcon,
    title: "Recordings",
    text: "Replay the call with the transcript beside it, whenever you need the details.",
  },
  {
    icon: HistoryIcon,
    title: "Searchable history",
    text: "All your meetings, agents and summaries in one organised, searchable workspace.",
  },
];

const steps = [
  {
    title: "Create your AI agent",
    text: "Give it a name and instructions — an interviewer, a tutor, a stand-up facilitator, anything.",
  },
  {
    title: "Start the meeting",
    text: "Jump on a video call with your agent. Meetzo records and transcribes as you talk.",
  },
  {
    title: "Get the summary",
    text: "After the call, read the Gemini-powered summary and chat with the transcript anytime.",
  },
];

const participants = [
  { initials: "AR", name: "Arif", tone: "from-green-500 to-emerald-700" },
  { initials: "AI", name: "Demo Assistant", tone: "from-emerald-600 to-green-900", agent: true },
  { initials: "SR", name: "Sara", tone: "from-teal-500 to-green-700" },
  { initials: "KM", name: "Karan", tone: "from-lime-600 to-green-800" },
];

const transcriptLines = [
  { speaker: "Arif", text: "Let's lock the launch date for Friday." },
  { speaker: "Demo Assistant", text: "Noted — launch confirmed for Friday, owners assigned." },
  { speaker: "Sara", text: "I'll share the summary with the team." },
];

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-green-200/70 via-emerald-100/50 to-transparent blur-2xl"
      />
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-green-900/10">
        {/* meeting header */}
        <div className="flex items-center gap-3 border-b border-green-100 bg-white px-5 py-3">
          <span className="flex size-9 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm shadow-green-600/30">
            <VideoIcon className="size-4.5" />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-sm font-semibold text-green-950">Product Sync</span>
            <span className="block text-xs text-muted-foreground">4 participants · AI agent listening</span>
          </span>
          <span className="ml-auto flex items-center gap-2 rounded-lg bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-100">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-red-500" />
            </span>
            REC 00:24:16
          </span>
        </div>
        <div className="grid gap-0 md:grid-cols-[1.6fr_1fr]">
          {/* video tiles */}
          <div className="bg-green-950 p-4 sm:p-5">
            <div className="grid grid-cols-2 gap-3">
              {participants.map((p) => (
                <div
                  key={p.name}
                  className={`relative flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br ${p.tone}`}
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white ring-2 ring-white/40 sm:size-14">
                    {p.agent ? <BotIcon className="size-6" /> : p.initials}
                  </span>
                  <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 text-[11px] font-medium text-white">
                    {p.agent && <SparklesIcon className="size-3 text-green-300" />}
                    {p.name}
                  </span>
                </div>
              ))}
            </div>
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
          {/* summary + transcript */}
          <div className="flex flex-col gap-4 bg-white p-5 text-left">
            <div className="rounded-2xl bg-green-50 p-4 ring-1 ring-green-100">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-green-800 uppercase">
                <SparklesIcon className="size-3.5" /> AI summary
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm text-green-950">
                {["Launch date locked for Friday", "Owners assigned for every task", "Summary shared with the team"].map(
                  (item) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-green-600" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                <CaptionsIcon className="size-3.5" /> Transcript
              </p>
              <ul className="mt-2.5 space-y-2.5">
                {transcriptLines.map((line) => (
                  <li key={line.text} className="text-sm">
                    <span className="font-semibold text-green-900">{line.speaker}: </span>
                    <span className="text-muted-foreground">{line.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto flex items-center gap-2 rounded-full bg-muted px-3.5 py-2 text-sm text-muted-foreground">
              <SearchIcon className="size-4 text-green-700" />
              Ask about this meeting…
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-svh bg-white text-green-950">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-green-100/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Meetzo home">
            <Logo size={36} />
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-green-950/80 md:flex">
            <a href="#features" className="transition-colors hover:text-green-700">
              Features
            </a>
            <Link href="/how-to-use" className="transition-colors hover:text-green-700">
              How it works
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="text-green-900 hover:bg-green-50 hover:text-green-800">
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button asChild className="rounded-full bg-green-600 px-5 text-white shadow-sm shadow-green-600/25 hover:bg-green-700">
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
            className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-green-200/40 blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24">
            <p className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1.5 text-xs font-semibold text-green-800 ring-1 ring-green-200 duration-700">
              <SparklesIcon className="size-3.5" />
              AI summaries &amp; Q&amp;A powered by Gemini
            </p>
            <h1 className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance duration-700 sm:text-5xl lg:text-6xl">
              Meetings that remember <span className="text-green-600">everything</span>, so you
              don&apos;t have to
            </h1>
            <p className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 mx-auto mt-5 max-w-2xl text-base text-pretty text-muted-foreground duration-700 sm:text-lg">
              Meetzo joins your video calls with custom AI agents, transcribes every word, and
              turns each meeting into a smart summary you can search and chat with later.
            </p>
            <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 mt-8 flex flex-col items-center justify-center gap-3 duration-700 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-full bg-green-600 px-7 text-base text-white shadow-lg shadow-green-600/25 hover:bg-green-700 sm:w-auto"
              >
                <Link href="/sign-up">
                  Start meeting smarter <ArrowRightIcon />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full rounded-full border-green-200 bg-white px-7 text-base text-green-900 hover:bg-green-50 hover:text-green-800 sm:w-auto"
              >
                <Link href="/sign-in">Sign in</Link>
              </Button>
            </div>
            <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 mt-14 duration-1000">
              <ProductPreview />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Everything after &ldquo;hello&rdquo;, handled
            </h2>
            <p className="mt-3 text-muted-foreground">
              From the first word to the final action item, Meetzo keeps the record for you.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <article
                key={f.title}
                className="group rounded-3xl bg-white p-6 ring-1 ring-green-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-600/10 hover:ring-green-200"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition-colors group-hover:bg-green-600 group-hover:text-white">
                  <f.icon className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-20 bg-green-50/70">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Up and running in three steps
              </h2>
            </div>
            <ol className="mt-12 grid gap-5 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.title} className="relative rounded-3xl bg-white p-6 ring-1 ring-green-100">
                  <span className="flex size-10 items-center justify-center rounded-full bg-green-600 text-base font-bold text-white shadow-md shadow-green-600/30">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
            <Link
              href="/how-to-use"
              className="group mx-auto mt-8 flex max-w-2xl items-center justify-between gap-4 rounded-3xl bg-white px-6 py-5 ring-1 ring-green-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-green-600/10"
            >
              <span className="text-left">
                <span className="block font-semibold">New to Meetzo?</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  Follow the full step-by-step guide — account, agent, call, summary.
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-green-600/25 transition-colors group-hover:bg-green-700">
                How to use <ArrowRightIcon className="size-4" />
              </span>
            </Link>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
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
                Your next meeting could summarise itself
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-green-100/85">
                Create your free account, add an AI agent, and let Meetzo take the notes from
                here.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 h-12 rounded-full bg-white px-7 text-base font-semibold text-green-900 shadow-lg hover:bg-green-50"
              >
                <Link href="/sign-up">
                  Get started free <ArrowRightIcon />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-green-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <Logo size={28} textClassName="text-base" />
          <p>AI-powered video meetings, transcripts and summaries.</p>
          <div className="flex gap-6 font-medium">
            <Link href="/how-to-use" className="transition-colors hover:text-green-700">
              How to use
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
