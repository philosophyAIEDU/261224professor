import { Award, Briefcase, GraduationCap } from "lucide-react";
import {
  awardList,
  careerList,
  educationList,
  professorProfile,
} from "@/data/profile";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-[#B48A3E] uppercase">
            About & Curriculum Vitae
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2342] sm:text-3xl">
            프로필 및 약력
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            {professorProfile.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Education */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 lg:col-span-6">
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3.5">
              <GraduationCap className="h-5 w-5 text-[#0F2342]" />
              <h3 className="text-base font-bold text-[#0F2342]">학력 (Education)</h3>
            </div>
            <ul className="mt-5 space-y-5">
              {educationList.map((edu, idx) => (
                <li key={idx} className="relative pl-4 before:absolute before:top-2 before:left-0 before:h-2 before:w-2 before:rounded-full before:bg-[#B48A3E]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">{edu.degree}</p>
                    <span className="text-xs font-medium text-slate-500">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-700">
                    {edu.institution} · {edu.major}
                  </p>
                  {edu.note && (
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {edu.note}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Career */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 lg:col-span-6">
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3.5">
              <Briefcase className="h-5 w-5 text-[#0F2342]" />
              <h3 className="text-base font-bold text-[#0F2342]">
                주요 경력 및 학회 활동 (Career & Service)
              </h3>
            </div>
            <ul className="mt-5 space-y-4">
              {careerList.map((career, idx) => (
                <li key={idx} className="relative pl-4 before:absolute before:top-2 before:left-0 before:h-2 before:w-2 before:rounded-full before:bg-[#0F2342]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">{career.role}</p>
                    <span className="text-xs font-medium text-slate-500">
                      {career.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-700">{career.organization}</p>
                  {career.description && (
                    <p className="mt-1 text-xs text-slate-500">{career.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Awards */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3.5">
            <Award className="h-5 w-5 text-[#B48A3E]" />
            <h3 className="text-base font-bold text-[#0F2342]">
              주요 수상 내역 (Honors & Awards)
            </h3>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {awardList.map((award, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-100 bg-slate-50/70 p-4"
              >
                <span className="inline-block rounded bg-[#0F2342]/10 px-2 py-0.5 text-xs font-bold text-[#0F2342]">
                  {award.year}
                </span>
                <p className="mt-2.5 text-sm font-semibold leading-snug text-slate-900">
                  {award.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">{award.organization}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
