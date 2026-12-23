import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import { professorProfile } from "@/data/profile";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${professorProfile.name} ${professorProfile.title} | ${professorProfile.university} ${professorProfile.department}`,
  description: `${professorProfile.university} ${professorProfile.department} ${professorProfile.name} ${professorProfile.title} 공식 연구 홈페이지. ${professorProfile.tagline}`,
  keywords: [
    professorProfile.name,
    professorProfile.university,
    professorProfile.department,
    "경영학과 교수",
    "연구실",
    ...professorProfile.researchKeywords,
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${notoSerifKr.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#0F2342] selection:text-white">
        {children}
      </body>
    </html>
  );
}
