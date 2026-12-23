"use client";

import { Printer } from "lucide-react";

export default function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-md bg-[#0F2342] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B3A6B]"
    >
      <Printer className="h-4 w-4" />
      PDF 저장 / 인쇄
    </button>
  );
}
