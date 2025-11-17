import type { ReactNode } from "react";

interface TooltipProps {
  text: string;
  children: ReactNode;
}

export default function Tooltip({ text, children }: TooltipProps) {
  return (
    <div className="relative group inline-block">
      {children}

      <div
        className="
          opacity-0 group-hover:opacity-100
          transition-opacity duration-200
          absolute -bottom-8 left-1/2 -translate-x-1/2
          whitespace-nowrap text-xs
          bg-black/80 text-cream px-2 py-1
          rounded shadow-xl border border-black/40
          pointer-events-none
        "
      >
        {text}
      </div>
    </div>
  );
}
