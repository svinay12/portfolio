import { cn } from "@/lib/utils";

interface SectionContainerProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  ariaLabelledby?: string;
}

export function SectionContainer({
  id,
  children,
  className,
  ariaLabelledby,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn("relative py-[var(--section-padding)]", className)}
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-6 md:px-8">
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  id?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  id,
}: SectionHeaderProps) {
  return (
    <header className={cn("mb-16 max-w-2xl", className)}>
      {label && (
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-royal-gold">
          {label}
        </p>
      )}
      <h2
        id={id}
        className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </header>
  );
}

export function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="relative min-h-screen">{children}</div>;
}
