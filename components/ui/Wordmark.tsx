"use client";

import Link from "next/link";

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2 group" aria-label="Hook Forge">
      <div className="relative">
        <div className="w-8 h-8 rounded-lg bg-ink flex items-center justify-center transition-transform group-hover:rotate-3">
          <span className="text-brand font-display font-bold text-base leading-none">H</span>
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-brand" />
      </div>
      {!compact && (
        <span className="font-display font-semibold text-ink tracking-tight text-[17px]">
          Hook Forge
        </span>
      )}
    </Link>
  );
}
