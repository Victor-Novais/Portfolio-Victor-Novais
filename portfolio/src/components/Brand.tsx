import { cn } from "@/lib/utils";

/** "novais●": o ponto verde é o sinal de "no ar". */
export function Wordmark({ className, tone = "paper" }: { className?: string; tone?: "paper" | "night" }) {
  return (
    <span className={cn("type-display inline-flex items-baseline text-[1.6rem] lowercase", tone === "night" ? "text-on-night" : "text-ink", className)}>
      novais
      <span aria-hidden className="go-dot ml-[0.08em] inline-block size-[0.24em] rounded-full bg-go" />
    </span>
  );
}

export function LiveDot({ className }: { className?: string }) {
  return <span aria-hidden className={cn("go-dot inline-block size-2 rounded-full bg-go", className)} />;
}
