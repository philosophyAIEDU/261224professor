"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Menu, X } from "lucide-react";
import { professorProfile } from "@/data/profile";

const navItems = [
  { label: "소개 · 약력", href: "#about" },
  { label: "연구 · 논문", href: "#research" },
  { label: "강의", href: "#teaching" },
  { label: "연구실 · 소식", href: "#lab" },
  { label: "연락처", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const cvHref = professorProfile.cvPdfUrl || "/cv";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-left transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0F2342] font-serif text-sm font-semibold text-white">
            {professorProfile.name.slice(0, 1)}
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-[#0F2342] sm:text-base">
              {professorProfile.name} {professorProfile.title}
            </p>
            <p className="text-xs text-slate-500">
              {professorProfile.university} {professorProfile.department}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="주요 메뉴">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2342]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href={cvHref}
            target={professorProfile.cvPdfUrl ? "_blank" : undefined}
            rel={professorProfile.cvPdfUrl ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2342] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B3A6B]"
          >
            <FileText className="h-3.5 w-3.5" />
            CV / 약력
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-[#0F2342] md:hidden"
          aria-label="메뉴 열기"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="모바일 메뉴">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F2342]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href={cvHref}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0F2342] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1B3A6B]"
            >
              <FileText className="h-4 w-4" />
              CV / 약력 보기
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
