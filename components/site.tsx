import { cn } from "@/lib/utils";

// ponytail: one home for repeated section/card/tag classes
export const cardHover =
  "transition-colors hover:border-primary/40 hover:shadow-[0_0_40px_-12px_#B07D4F]";

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs tracking-widest text-muted-foreground">
      {children}
    </p>
  );
}

export function Section({
  id,
  children,
  className,
  background,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  background?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden scroll-mt-20 py-16 sm:py-20",
        className
      )}
    >
      {background}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-6">
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
    </>
  );
}

export function Chip({ children }: { children: string }) {
  return (
    <li className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
      {children}
    </li>
  );
}
