import { Zap } from "lucide-react";

interface EyebrowProps {
  children: string;
  className?: string;
}

export default function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#0088FF] ${className}`}
    >
      <Zap className="size-3.5 fill-[#0088FF]" strokeWidth={2.2} aria-hidden="true" />
      {children}
    </p>
  );
}
