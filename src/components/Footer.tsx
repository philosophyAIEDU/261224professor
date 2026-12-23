import { professorProfile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8 text-xs text-slate-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-slate-700">
            {professorProfile.name} {professorProfile.title} ·{" "}
            {professorProfile.university} {professorProfile.department}
          </p>
          <p className="mt-1">
            © 2026 {professorProfile.englishName}. All rights reserved.
          </p>
        </div>
        <a
          href="#"
          className="font-medium text-slate-600 transition-colors hover:text-[#0F2342]"
        >
          맨 위로 ↑
        </a>
      </div>
    </footer>
  );
}
