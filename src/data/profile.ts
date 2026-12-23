/**
 * 교수님 프로필 및 약력 데이터
 * --------------------------------------------------
 * 이 파일의 내용만 수정하시면 웹사이트의 프로필, 약력,
 * 학력, 경력, 수상 내역, 연락처가 자동으로 업데이트됩니다.
 */

export interface AcademicLink {
  label: string;
  url: string;
  handle?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  major: string;
  period: string;
  note?: string;
}

export interface CareerItem {
  role: string;
  organization: string;
  period: string;
  description?: string;
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
}

export const professorProfile = {
  // 기본 인적 사항 (교수님 실제 정보로 교체해 주세요)
  name: "김민수",
  englishName: "Min-Soo Kim, Ph.D.",
  title: "교수",
  department: "경영대학 경영학과",
  university: "한국대학교",
  labName: "전략·혁신경영 연구실",
  labEnglishName: "Strategy & Innovation Research Lab",
  tagline:
    "디지털 전환 시대의 기업 전략, 지속가능경영(ESG), 그리고 조직 혁신의 메커니즘을 실증적으로 탐구합니다.",
  bio: [
    "한국대학교 경영대학 경영학과 교수로 재직 중이며, 전략경영과 기술혁신 분야의 실증 연구를 수행하고 있습니다. 급변하는 글로벌 경영 환경 속에서 기업이 어떻게 지속가능한 경쟁우위를 구축하고 조직 역량을 재편하는지에 깊은 관심을 두고 연구합니다.",
    "주요 연구 결과는 Strategic Management Journal, Organization Science, Research Policy 및 국내 주요 경영학 학술지에 게재되었으며, 한국경영학회 및 한국전략경영학회 편집위원으로 활동하며 학계와 산업계의 가교 역할을 수행하고 있습니다.",
  ],
  researchKeywords: [
    "기업전략 (Corporate Strategy)",
    "디지털 전환 (Digital Transformation)",
    "ESG 및 지속가능경영",
    "기술혁신 및 AI 도입",
    "조직학습과 동적역량",
  ],
  metrics: [
    { label: "국제학술지 (SSCI)", value: "18+" },
    { label: "국내학술지 (KCI)", value: "24+" },
    { label: "국책·산학 연구과제", value: "12건" },
    { label: "배출 석·박사", value: "15명" },
  ],
  contact: {
    email: "mskim@university.ac.kr",
    phone: "02-1234-5678",
    office: "경영관 504호",
    address: "서울특별시 OO구 대학로 123 한국대학교 경영관 504호 (우 01234)",
    officeHours: "화요일 · 목요일 14:00 – 16:00",
    officeHoursNote: "방문 전 이메일로 사전 예약해 주시면 원활한 면담이 가능합니다.",
  },
  links: [
    { label: "Google Scholar", url: "https://scholar.google.com" },
    { label: "ORCID", url: "https://orcid.org", handle: "0000-0000-0000-0000" },
    { label: "KCI 연구자정보", url: "https://www.kci.go.kr" },
    { label: "SSRN", url: "https://www.ssrn.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com" },
  ] as AcademicLink[],
  // 별도 PDF 파일이 있다면 public/cv.pdf에 넣고 "/cv.pdf"로 변경하세요.
  // 비워두면 웹사이트 내 '인쇄/PDF 저장 가능한 약력(/cv)' 페이지로 연결됩니다.
  cvPdfUrl: "",
};

export const educationList: EducationItem[] = [
  {
    degree: "경영학 박사 (Ph.D. in Business Administration)",
    institution: "University of Michigan, Ross School of Business",
    major: "전략경영 (Strategy)",
    period: "2012 – 2017",
    note: "박사논문: Strategic Renewal and Dynamic Capabilities in Digital Ecosystems",
  },
  {
    degree: "경영학 석사 (M.S. in Business Administration)",
    institution: "한국대학교 대학원",
    major: "경영전략 및 국제경영",
    period: "2010 – 2012",
  },
  {
    degree: "경영학 학사 (B.B.A.)",
    institution: "한국대학교 경영대학",
    major: "경영학 (우등 졸업)",
    period: "2004 – 2010",
  },
];

export const careerList: CareerItem[] = [
  {
    role: "정교수",
    organization: "한국대학교 경영대학 경영학과",
    period: "2024 – 현재",
    description: "전략·혁신경영 연구실 지도교수, 경영대학 연구부학장",
  },
  {
    role: "부교수",
    organization: "한국대학교 경영대학 경영학과",
    period: "2020 – 2024",
    description: "MBA 주임교수 (2022 – 2024)",
  },
  {
    role: "조교수",
    organization: "대한대학교 경영학부",
    period: "2017 – 2020",
  },
  {
    role: "편집위원 (Editorial Board Member)",
    organization: "한국경영학회 『경영학연구』 / 한국전략경영학회 『전략경영연구』",
    period: "2021 – 현재",
  },
  {
    role: "자문위원",
    organization: "지속가능경영 정책자문위원회",
    period: "2023 – 현재",
  },
];

export const awardList: AwardItem[] = [
  {
    year: "2025",
    title: "한국경영학회 최우수논문상",
    organization: "한국경영학회",
  },
  {
    year: "2024",
    title: "경영대학 최우수 강의상 (Best Teaching Award)",
    organization: "한국대학교 경영대학",
  },
  {
    year: "2023",
    title: "한국전략경영학회 학술상",
    organization: "한국전략경영학회",
  },
  {
    year: "2021",
    title: "Academy of Management (AOM) Best Paper Proceedings 선정",
    organization: "Academy of Management",
  },
];
