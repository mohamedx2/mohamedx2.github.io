export default function ProjectTag({ tag, highlight }: { tag: string; highlight?: boolean }) {
  if (highlight) {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 bg-primary px-3 py-1 font-label-caps text-[9px] uppercase tracking-widest text-on-primary">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-on-primary" aria-hidden />
        {tag}
      </span>
    );
  }

  return (
    <span className="relative inline-flex shrink-0 items-center overflow-hidden border border-primary px-3 py-1 font-label-caps text-[9px] uppercase tracking-widest">
      <span className="absolute bottom-0 left-0 top-0 w-[3px] bg-primary" aria-hidden />
      <span className="pl-1.5">{tag}</span>
    </span>
  );
}
