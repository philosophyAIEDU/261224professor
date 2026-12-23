import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PrintCvButton from "@/components/PrintCvButton";
import {
  awardList,
  careerList,
  educationList,
  professorProfile,
} from "@/data/profile";
import { publications } from "@/data/publications";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: `CV / 약력 | ${professorProfile.name} ${professorProfile.title}`,
  description: `${professorProfile.name} ${professorProfile.title} 상세 학술 이력서(Curriculum Vitae)`,
};

export default function CvPage() {
  return (
    <div className="min-h-screen bg-slate-100 py-8 sm:py-12 print:bg-white print:py-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl items-center justify-between px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F2342]"
        >
          <ArrowLeft className="h-4 w-4" />
          홈페이지로 돌아가기
        </Link>
        <PrintCvButton />
      </div>

      {/* Printable A4-style Document */}
      <article className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <header className="border-b-2 border-[#0F2342] pb-6">
          <p className="text-xs font-bold tracking-widest text-[#B48A3E] uppercase">
            Curriculum Vitae
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif text-3xl font-bold text-[#0F2342]">
                {professorProfile.name} ({professorProfile.englishName})
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {professorProfile.university} {professorProfile.department}{" "}
                {professorProfile.title}
              </p>
            </div>
            <div className="space-y-0.5 text-xs text-slate-600 sm:text-right">
              <p>{professorProfile.contact.email}</p>
              <p>{professorProfile.contact.phone}</p>
              <p>{professorProfile.contact.address}</p>
            </div>
          </div>
        </header>

        {/* Research Interests */}
        <section className="mt-7">
          <h2 className="border-b border-slate-200 pb-1.5 text-sm font-bold tracking-wide text-[#0F2342] uppercase">
            연구 분야 (Research Interests)
          </h2>
          <p className="mt-3 text-sm text-slate-700">
            {professorProfile.researchKeywords.join(" · ")}
          </p>
        </section>

        {/* Education */}
        <section className="mt-7">
          <h2 className="border-b border-slate-200 pb-1.5 text-sm font-bold tracking-wide text-[#0F2342] uppercase">
            학력 (Education)
          </h2>
          <ul className="mt-3 space-y-3">
            {educationList.map((edu, idx) => (
              <li key={idx} className="flex flex-col justify-between gap-1 sm:flex-row">
                <div>
                  <p className="text-sm font-bold text-slate-900">{edu.degree}</p>
                  <p className="text-xs text-slate-600">
                    {edu.institution} · {edu.major}
                  </p>
                  {edu.note && (
                    <p className="text-xs text-slate-500">{edu.note}</p>
                  )}
                </div>
                <span className="shrink-0 text-xs font-medium text-slate-500">
                  {edu.period}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Career */}
        <section className="mt-7">
          <h2 className="border-b border-slate-200 pb-1.5 text-sm font-bold tracking-wide text-[#0F2342] uppercase">
            주요 경력 및 학회 활동 (Academic Appointments & Service)
          </h2>
          <ul className="mt-3 space-y-2.5">
            {careerList.map((item, idx) => (
              <li key={idx} className="flex flex-col justify-between gap-1 sm:flex-row">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.role}, {item.organization}
                  </p>
                  {item.description && (
                    <p className="text-xs text-slate-500">{item.description}</p>
                  )}
                </div>
                <span className="shrink-0 text-xs font-medium text-slate-500">
                  {item.period}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Publications */}
        <section className="mt-7">
          <h2 className="border-b border-slate-200 pb-1.5 text-sm font-bold tracking-wide text-[#0F2342] uppercase">
            주요 논문 및 저서 (Selected Publications)
          </h2>
          <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm text-slate-800">
            {publications.map((pub) => (
              <li key={pub.id} className="leading-relaxed">
                <span className="font-medium">{pub.authors}</span> ({pub.year}).{" "}
                <span className="font-semibold text-slate-950">{pub.title}</span>.{" "}
                <span className="italic text-slate-700">{pub.journal}</span>.
              </li>
            ))}
          </ol>
        </section>

        {/* Teaching */}
        <section className="mt-7">
          <h2 className="border-b border-slate-200 pb-1.5 text-sm font-bold tracking-wide text-[#0F2342] uppercase">
            담당 강의 (Teaching)
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {courses.map((course) => (
              <li key={course.code} className="text-xs text-slate-700">
                <span className="font-semibold text-slate-900">
                  [{course.level}] {course.title}
                </span>{" "}
                ({course.englishTitle})
              </li>
            ))}
          </ul>
        </section>

        {/* Awards */}
        <section className="mt-7">
          <h2 className="border-b border-slate-200 pb-1.5 text-sm font-bold tracking-wide text-[#0F2342] uppercase">
            수상 내역 (Honors & Awards)
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-800">
            {awardList.map((award, idx) => (
              <li key={idx} className="flex justify-between gap-4">
                <span>
                  <span className="font-semibold">{award.title}</span> —{" "}
                  {award.organization}
                </span>
                <span className="shrink-0 text-xs text-slate-500">
                  {award.year}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
