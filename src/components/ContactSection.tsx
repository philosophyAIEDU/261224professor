"use client";

import { useState } from "react";
import { Check, Clock, Copy, Mail, MapPin, Phone } from "lucide-react";
import { professorProfile } from "@/data/profile";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(professorProfile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0F2342] text-white shadow-sm">
          <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-widest text-[#E5C17B] uppercase">
                Contact & Office Hours
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
                연락처 및 면담 안내
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                공동 연구, 학술 교류, 기업 자문, 강연 요청 및 대학원 진학 상담 등
                모든 문의는 이메일로 연락해 주시면 가장 빠르게 답변드리겠습니다.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${professorProfile.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#B48A3E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E7630]"
                >
                  <Mail className="h-4 w-4" />
                  이메일 보내기
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-300" />
                      이메일 주소 복사됨
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      이메일 주소 복사
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-4 rounded-xl bg-white/10 p-6 text-sm backdrop-blur-xs lg:col-span-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C17B]" />
                <div>
                  <p className="text-xs font-semibold text-slate-300">이메일</p>
                  <p className="mt-0.5 font-medium text-white">
                    {professorProfile.contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C17B]" />
                <div>
                  <p className="text-xs font-semibold text-slate-300">연구실 전화</p>
                  <p className="mt-0.5 font-medium text-white">
                    {professorProfile.contact.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C17B]" />
                <div>
                  <p className="text-xs font-semibold text-slate-300">연구실 위치</p>
                  <p className="mt-0.5 font-medium text-white">
                    {professorProfile.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C17B]" />
                <div>
                  <p className="text-xs font-semibold text-slate-300">
                    학생 면담 시간 (Office Hours)
                  </p>
                  <p className="mt-0.5 font-medium text-white">
                    {professorProfile.contact.officeHours}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    {professorProfile.contact.officeHoursNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
