import { Asterisk } from "lucide-react";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand ${className}`}>
      <Asterisk aria-hidden="true" strokeWidth={2.7} />
      <span>
        emilia lab<span className="sr-only"> — Home</span>
      </span>
    </span>
  );
}
