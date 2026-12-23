import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { professorProfile } from "@/data/profile";

export default function HeroSection() {
  const cvHref = professorProfile.cvPdfUrl || "/cv";

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0F2342 1px, transparent 1px), linear-gradient(to bottom, #0F2342 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Profile Overview */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F2342]/15 bg-[#0F2342]/5 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#0F2342]">
              <GraduationCap className="h-3.5 w-3.5 text-[#B48A3E]" />
              {professorProfile.university} · {professorProfile.department}
            </div>

            <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#0F2342] sm:text-4xl lg:text-5xl">
              {professorProfile.name}{" "}
              <span className="font-sans text-xl font-medium text-slate-500 sm:text-2xl">
                {professorProfile.title}
              </span>
            </h1>
            <p className="mt-1.5 text-sm font-medium tracking-wide text-[#B48A3E] sm:text-base">
              {professorProfile.englishName} · {professorProfile.labName}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {professorProfile.tagline}
            </p>

            {/* Research Keywords */}
            <div className="mt-6 flex flex-wrap gap-2">
              {professorProfile.researchKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs"
                >
                  {keyword}
                </span>
              ))}
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F2342] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1B3A6B]"
              >
                연구 및 논문 보기
              </a>
              <Link
                href={cvHref}
                target={professorProfile.cvPdfUrl ? "_blank" : undefined}
                rel={professorProfile.cvPdfUrl ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#0F2342] hover:text-[#0F2342]"
              >
                <FileText className="h-4 w-4 text-[#B48A3E]" />
                CV / 약력 다운로드
              </Link>
              <a
                href={`mailto:${professorProfile.contact.email}`}
                className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F2342]"
              >
                <Mail className="h-4 w-4" />
                이메일 문의
              </a>
            </div>

            {/* Academic Links */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-600">
              <span className="text-slate-400">학술 프로필</span>
              {professorProfile.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0F2342]"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 text-slate-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Portrait Card & Office Info */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              {/*
                프로필 사진 교체 방법:
                1. public/professor.jpg 경로에 교수님 사진을 저장합니다.
                2. 아래 플레이스홀더 div 대신 <img src="/professor.jpg" alt="교수님 프로필" className="h-64 w-full object-cover" /> 를 사용하세요.
              */}
              <div className="relative flex h-60 flex-col items-center justify-center bg-gradient-to-br from-[#0F2342] via-[#16325B] to-[#1E4276] px-6 text-center text-white">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#B48A3E]/70 bg-white/10 font-serif text-3xl font-semibold text-white">
                  {professorProfile.name.slice(0, 1)}
                </div>
                <p className="mt-4 font-serif text-lg font-semibold">
                  {professorProfile.name} {professorProfile.title}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {professorProfile.labEnglishName}
                </p>
                <span className="mt-3 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-slate-200">
                  public/professor.jpg 추가 시 사진 표시
                </span>
              </div>

              <div className="space-y-3 p-5 text-sm">
                <div className="flex items-start gap-2.5 text-slate-600">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B48A3E]" />
                  <span>
                    {professorProfile.university} {professorProfile.department}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B48A3E]" />
                  <span>{professorProfile.contact.office}</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-600">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B48A3E]" />
                  <a
                    href={`mailto:${professorProfile.contact.email}`}
                    className="break-all hover:text-[#0F2342] hover:underline"
                  >
                    {professorProfile.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:grid-cols-4 sm:p-6">
          {professorProfile.metrics.map((metric) => (
            <div
              key={metric.label}
              className="border-l-2 border-[#B48A3E]/60 pl-4"
            >
              <p className="font-serif text-2xl font-bold text-[#0F2342] sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
