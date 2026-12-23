"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Search,
} from "lucide-react";
import {
  PublicationCategory,
  ResearchField,
  publications,
  researchAreas,
} from "@/data/publications";

const categories: Array<"전체" | PublicationCategory> = [
  "전체",
  "국제학술지 (SSCI)",
  "국내학술지 (KCI)",
  "진행 중 연구 (Working Paper)",
  "저서 및 역서",
];

const fields: Array<"전체 분야" | ResearchField> = [
  "전체 분야",
  "기업전략",
  "디지털 전환",
  "ESG 경영",
  "조직혁신",
];

export default function ResearchSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "전체" | PublicationCategory
  >("전체");
  const [selectedField, setSelectedField] = useState<"전체 분야" | ResearchField>(
    "전체 분야"
  );
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPublications = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications
      .filter((pub) => {
        if (selectedCategory !== "전체" && pub.category !== selectedCategory) {
          return false;
        }
        if (selectedField !== "전체 분야" && pub.field !== selectedField) {
          return false;
        }
        if (q) {
          const hay = `${pub.title} ${pub.authors} ${pub.journal} ${pub.year} ${pub.abstract}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      })
      .sort((a, b) => b.year - a.year);
  }, [selectedCategory, selectedField, query]);

  const handleCopyBibtex = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  return (
    <section
      id="research"
      className="scroll-mt-20 border-y border-slate-200 bg-slate-50/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Research Areas */}
        <div>
          <p className="text-xs font-bold tracking-widest text-[#B48A3E] uppercase">
            Research & Publications
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#0F2342] sm:text-3xl">
            주요 연구 분야
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            이론적 엄밀성과 실무적 함의를 겸비한 실증 연구를 통해 현대 기업이 직면한 핵심 전략 과제를 탐구합니다.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {researchAreas.map((area) => {
              const isSelected = selectedField === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() =>
                    setSelectedField((prev) =>
                      prev === area.id ? "전체 분야" : area.id
                    )
                  }
                  className={`group flex flex-col rounded-xl border p-5 text-left transition-all ${
                    isSelected
                      ? "border-[#0F2342] bg-[#0F2342] text-white shadow-md"
                      : "border-slate-200 bg-white text-slate-900 hover:border-[#0F2342]/40 hover:shadow-sm"
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold tracking-wide uppercase ${
                      isSelected ? "text-[#E5C17B]" : "text-[#B48A3E]"
                    }`}
                  >
                    {area.englishTitle}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold">{area.title}</h3>
                  <p
                    className={`mt-2.5 text-xs leading-relaxed ${
                      isSelected ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {area.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {area.topics.map((topic) => (
                      <span
                        key={topic}
                        className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                          isSelected
                            ? "bg-white/15 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Publications */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#0F2342] sm:text-2xl">
                주요 논문 및 저서
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                총 <span className="font-semibold text-[#0F2342]">{filteredPublications.length}</span>건의 연구 실적이 표시되고 있습니다.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="논문 제목, 저자, 저널 검색..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0F2342] focus:ring-1 focus:ring-[#0F2342] focus:outline-none"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  selectedCategory === cat
                    ? "bg-[#0F2342] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F2342]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Field Filter Pills */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-slate-500">분야 필터:</span>
            {fields.map((field) => (
              <button
                key={field}
                type="button"
                onClick={() => setSelectedField(field)}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  selectedField === field
                    ? "bg-[#B48A3E]/15 text-[#8A6623] ring-1 ring-[#B48A3E]/40"
                    : "bg-slate-200/60 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {field}
              </button>
            ))}
          </div>

          {/* Publication Cards */}
          <div className="mt-6 space-y-4">
            {filteredPublications.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                선택하신 조건에 해당하는 연구 실적이 없습니다. 필터를 초기화해 보세요.
              </div>
            ) : (
              filteredPublications.map((pub) => {
                const isExpanded = expandedId === pub.id;
                return (
                  <article
                    key={pub.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition-shadow hover:shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-[#0F2342] px-2 py-0.5 font-bold text-white">
                        {pub.year}
                      </span>
                      <span className="rounded bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700">
                        {pub.category}
                      </span>
                      <span className="rounded bg-[#B48A3E]/10 px-2.5 py-0.5 font-semibold text-[#8A6623]">
                        {pub.field}
                      </span>
                      {pub.badge && (
                        <span className="rounded border border-[#B48A3E]/40 bg-amber-50/70 px-2 py-0.5 font-semibold text-[#8A6623]">
                          {pub.badge}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 text-base font-bold leading-snug text-slate-900 sm:text-lg">
                      {pub.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-600">{pub.authors}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#1B3A6B]">
                      <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#B48A3E]" />
                      <span>{pub.journal}</span>
                    </p>

                    {/* Action Row */}
                    <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-3.5 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : pub.id)
                        }
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-3 py-1.5 text-slate-700 transition-colors hover:border-[#0F2342] hover:text-[#0F2342]"
                      >
                        {isExpanded ? (
                          <>
                            초록 접기 <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            초록 보기 <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>

                      {pub.bibtex && (
                        <button
                          type="button"
                          onClick={() => handleCopyBibtex(pub.id, pub.bibtex!)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-3 py-1.5 text-slate-700 transition-colors hover:border-[#0F2342] hover:text-[#0F2342]"
                        >
                          {copiedId === pub.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              BibTeX 복사됨
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              BibTeX 복사
                            </>
                          )}
                        </button>
                      )}

                      {pub.link && (
                        <a
                          href={pub.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[#0F2342] hover:bg-slate-100"
                        >
                          원문 / DOI
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    {isExpanded && (
                      <div className="mt-4 rounded-lg border border-slate-200/80 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                        <p className="mb-1 text-xs font-bold text-[#0F2342]">
                          연구 요약 (Abstract)
                        </p>
                        <p>{pub.abstract}</p>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
