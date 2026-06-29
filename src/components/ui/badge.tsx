import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}

export function TechBadge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-royal-blue/20 bg-royal-blue/5 px-3 py-1.5 text-xs font-medium text-royal-blue-light transition-colors hover:border-royal-blue/40 hover:bg-royal-blue/10",
        className
      )}
    >
      {children}
    </span>
  );
}
