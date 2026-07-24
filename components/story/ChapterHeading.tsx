import { cn } from "@/lib/utils";

interface ChapterHeadingProps {
  id?: string;
  chapter: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  align?: "left" | "center";
}

export default function ChapterHeading({
  id,
  chapter,
  eyebrow,
  title,
  accent,
  description,
  align = "left",
}: ChapterHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <div
        className={cn(
          "mb-5 flex items-center gap-3",
          align === "center" && "justify-center",
        )}
      >
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">
          Chapter {chapter}
        </span>
        <span className="h-px w-12 bg-primary/45" />
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
          {eyebrow}
        </span>
      </div>
      <h2
        id={id}
        className="text-balance font-sans text-4xl font-bold leading-[0.96] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl"
      >
        {title}{" "}
        <span className="story-gradient-text font-serif italic">{accent}</span>
      </h2>
      <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
        {description}
      </p>
    </div>
  );
}
