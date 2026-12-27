interface SceneLabelProps {
  text: string;
  accent?: "gold" | "apple";
  className?: string;
}

export function SceneLabel({
  text,
  accent = "gold",
  className = "",
}: SceneLabelProps) {
  const dotClass = accent === "apple" ? "bg-apple" : "bg-gold";
  const textClass = accent === "apple" ? "text-apple" : "text-gold";

  return (
    <div
      className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] ${textClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${dotClass}`}
      />
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="h-px w-8 bg-current/35"
      />
    </div>
  );
}
