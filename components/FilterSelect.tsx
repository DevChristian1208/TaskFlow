import { ChevronDown } from "lucide-react";

// Native select with its own chevron, so the arrow keeps the same spacing as
// the other dropdowns instead of sitting at the edge in every browser.
export default function FilterSelect({
  className = "",
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative shrink-0">
      <select
        {...props}
        className={`h-11 appearance-none rounded-full border border-border bg-card pl-4 pr-11 shadow-apple-sm outline-none cursor-pointer focus:ring-2 focus:ring-ring transition-shadow duration-200 ease-apple ${className}`}
      >
        {children}
      </select>
      <ChevronDown
        size={18}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}
