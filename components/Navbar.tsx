"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "./ui/Wordmark";
import { Button } from "./ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-lg border-b border-ink/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Wordmark />

        <nav className="hidden md:flex items-center gap-8 text-sm text-ink-700">
          <a href="#how" className="hover:text-ink transition-colors">
            How it works
          </a>
          <a href="#niches" className="hover:text-ink transition-colors">
            Niches
          </a>
          <a href="#why" className="hover:text-ink transition-colors">
            Why Hook Forge
          </a>
        </nav>

        <Link href="/generator">
          <Button size="sm">Generate hooks →</Button>
        </Link>
      </div>
    </header>
  );
}
