export function BrutalHeader({
  tag,
  title,
  subtitle,
}: {
  tag?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="space-y-3">
      {tag && <span className="tag-brutal">{tag}</span>}
      <h1 className="text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="max-w-md font-mono text-sm leading-relaxed text-brutal-concrete">
          {subtitle}
        </p>
      )}
    </header>
  );
}
