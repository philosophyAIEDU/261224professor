"use client";

import { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { CourseLevel, courses } from "@/data/courses";

export default function TeachingSection() {
  const [levelFilter, setLevelFilter] = useState<"전체" | CourseLevel>("전체");

  const filtered =
    levelFilter === "전체"
      ? courses
      : courses.filter((c) => c.level === levelFilter);

  return (
    <section id="teaching" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#B48A3E] uppercase">
              Teaching & Courses
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2342] sm:text-3xl">
              강의 소개
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              이론적 토대와 최신 글로벌 기업 사례를 결합하여, 학생들이 스스로 전략적 문제를 정의하고 해결하는 역량을 기르는 수업을 지향합니다.
            </p>
          </div>

          <div className="flex gap-2">
            {(["전체", "학부", "대학원 / MBA"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  levelFilter === lvl
                    ? "bg-[#0F2342] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F2342]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((course) => (
            <div
              key={course.code}
              className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/40 p-6 transition-colors hover:border-[#0F2342]/30 hover:bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#0F2342] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                    {course.code}
                  </span>
                  <span className="rounded bg-[#B48A3E]/15 px-2.5 py-0.5 text-xs font-semibold text-[#8A6623]">
                    {course.level}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {course.semester}
                  </span>
                </div>
              </div>

              <h3 className="mt-3.5 text-lg font-bold text-[#0F2342]">
                {course.title}
              </h3>
              <p className="text-xs font-medium text-slate-500">
                {course.englishTitle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {course.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {course.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#B48A3E]" />
                  {course.schedule}
                </span>
                <span className="font-medium text-slate-400">
                  강의계획서: 학교 LMS 제공
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
