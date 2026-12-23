import { Bell, Mail, Sparkles, Users } from "lucide-react";
import { labMembers, labOverview, newsList } from "@/data/lab";
import { professorProfile } from "@/data/profile";

export default function LabNewsSection() {
  const currentMembers = labMembers.filter((m) => m.role !== "졸업생");
  const alumni = labMembers.filter((m) => m.role === "졸업생");

  return (
    <section
      id="lab"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left 7 cols: Lab & Members */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-widest text-[#B48A3E] uppercase">
              Research Lab & Advisees
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2342] sm:text-3xl">
              {labOverview.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {labOverview.englishTitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              {labOverview.description}
            </p>

            {/* Lab Pillars */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {labOverview.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-slate-200 bg-white p-4"
                >
                  <p className="text-sm font-bold text-[#0F2342]">
                    {pillar.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Current Members */}
            <div className="mt-8">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F2342]">
                <Users className="h-4 w-4 text-[#B48A3E]" />
                지도학생 (재학생)
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {currentMembers.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-lg border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-900">
                        {member.name}
                      </p>
                      <span className="rounded bg-[#0F2342]/10 px-2 py-0.5 text-[11px] font-semibold text-[#0F2342]">
                        {member.role}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      {member.interest}
                    </p>
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-[#0F2342]"
                      >
                        <Mail className="h-3 w-3" />
                        {member.email}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Alumni */}
            {alumni.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  주요 졸업생 진로 (Alumni)
                </p>
                <div className="mt-2.5 space-y-2">
                  {alumni.map((alum) => (
                    <div
                      key={alum.name}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-4 py-2.5 text-xs"
                    >
                      <span className="font-semibold text-slate-800">
                        {alum.name}
                      </span>
                      <span className="text-slate-600">{alum.placement}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recruitment Banner */}
            {labOverview.recruitment.open && (
              <div className="mt-7 rounded-xl border border-[#0F2342]/20 bg-[#0F2342] p-5 text-white">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E5C17B]">
                  <Sparkles className="h-4 w-4" />
                  대학원생 모집 안내
                </div>
                <h3 className="mt-1.5 text-base font-bold">
                  {labOverview.recruitment.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {labOverview.recruitment.description}
                </p>
                <a
                  href={`mailto:${professorProfile.contact.email}?subject=[대학원 지원 문의] `}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#B48A3E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9E7630]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  지원 및 사전 면담 문의
                </a>
              </div>
            )}
          </div>

          {/* Right 5 cols: Recent News */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#B48A3E]" />
              <p className="text-xs font-bold tracking-widest text-[#B48A3E] uppercase">
                Latest News
              </p>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2342]">
              최근 소식
            </h2>

            <div className="mt-6 space-y-4">
              {newsList.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded bg-[#0F2342]/10 px-2 py-0.5 font-semibold text-[#0F2342]">
                      {item.category}
                    </span>
                    <span className="font-mono text-slate-400">{item.date}</span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold leading-snug text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
