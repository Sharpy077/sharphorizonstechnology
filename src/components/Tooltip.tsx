"use client";

import { useId, useState } from "react";

export function Tooltip({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <span className="relative inline-block align-middle">
      <button
        type="button"
        aria-describedby={open ? id : undefined}
        aria-label="More information"
        className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-ink-300 text-[10px] font-bold text-ink-500 hover:border-horizon-500 hover:text-horizon-700"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(!open)}
      >
        ?
      </button>
      {open && (
        <span
          id={id}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-lg bg-ink-950 px-3 py-2 text-xs font-normal leading-relaxed text-white shadow-lg"
        >
          {text}
        </span>
      )}
    </span>
  );
}
