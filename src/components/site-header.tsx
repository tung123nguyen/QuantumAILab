"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight, Close, Github, Menu, QuantumMark } from "@/components/icons";

const navItems = [
  { label: "Nền tảng", href: "/#features" },
  { label: "Nghiên cứu", href: "/#research" },
  { label: "Playground", href: "/playground" },
  { label: "Blog", href: "/blog" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8",
          scrolled &&
            "h-14 border-b border-white/[0.06] glass supports-[backdrop-filter]:bg-background/60",
        )}
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Quantum AI Lab"
        >
          <span className="relative grid size-9 place-items-center rounded-xl border border-brand-400/30 bg-brand-500/10 text-brand-300 transition-colors group-hover:text-brand-200">
            <QuantumMark className="size-5" />
            <span className="absolute inset-0 -z-10 rounded-xl bg-brand-500/20 blur-md" />
          </span>
          <span className="text-[0.95rem] font-semibold tracking-tight">
            Quantum<span className="text-brand-400"> AI</span> Lab
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm text-white/65 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white"
            aria-label="GitHub"
          >
            <Github className="size-5" />
          </Link>
          <ButtonLink href="/#contact" size="sm">
            Bắt đầu
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-lg text-white/80 transition-colors hover:bg-white/[0.06] md:hidden"
          aria-label="Mở menu"
          aria-expanded={open}
        >
          {open ? <Close className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "glass supports-[backdrop-filter]:bg-background/80 overflow-hidden border-b border-white/[0.06] transition-[max-height,opacity] duration-300 md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-white/75 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink
            href="/#contact"
            size="md"
            className="mt-2 w-full"
            onClick={() => setOpen(false)}
          >
            Bắt đầu
            <ArrowRight className="size-4" />
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
