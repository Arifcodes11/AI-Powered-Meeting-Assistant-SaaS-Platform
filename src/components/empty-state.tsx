import Image from "next/image";

interface Props {
  title: string;
  description: string;
  image?: string;
}

export const EmptyState = ({ title, description, image = "/empty.svg" }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl bg-card px-6 py-10 shadow-xl shadow-emerald-900/5 ring-1 ring-emerald-900/5 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 duration-500 dark:ring-white/5">
      <div className="rounded-full bg-emerald-50 p-4 ring-1 ring-emerald-100 dark:bg-emerald-500/10 dark:ring-emerald-500/20">
        <Image src={image} alt="Empty" width={180} height={180} />
      </div>
      <div className="mx-auto mt-6 flex max-w-md flex-col gap-y-2 text-center">
        <h6 className="text-lg font-semibold tracking-tight capitalize">{title}</h6>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};
