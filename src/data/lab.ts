/**
 * 연구실, 지도학생 및 최근 소식 데이터
 * --------------------------------------------------
 * 연구실 소개, 구성원, 졸업생 진로, 최근 학술 소식을 관리합니다.
 */

export interface LabMember {
  name: string;
  role: "박사과정" | "석사과정" | "졸업생";
  interest: string;
  email?: string;
  placement?: string; // 졸업생 진로
}

export interface NewsItem {
  id: string;
  date: string;
  category: "논문 게재" | "수상" | "학회 발표" | "연구과제" | "언론·기고";
  title: string;
  summary: string;
}

export const labOverview = {
  title: "전략·혁신경영 연구실",
  englishTitle: "Strategy & Innovation Research Lab",
  description:
    "전략·혁신경영 연구실은 데이터 기반의 엄밀한 실증 분석과 현장 밀착형 사례 연구를 결합하여, 기업과 사회가 직면한 핵심 전략 과제에 학문적·실무적 해답을 제시하는 연구 공동체입니다.",
  pillars: [
    {
      title: "주간 리서치 세미나",
      detail: "매주 금요일 오전, 최신 저널 논문 리뷰 및 구성원 진행 연구(Work-in-Progress) 피드백 세션을 운영합니다.",
    },
    {
      title: "데이터·실증 인프라",
      detail: "글로벌 재무·특허·ESG 데이터베이스와 텍스트 마이닝·계량분석(Stata, Python, R) 환경을 지원합니다.",
    },
    {
      title: "국내외 학회 교류",
      detail: "AOM, SMS 등 국제학술대회 및 한국경영학회·전략경영학회 발표와 공동연구를 적극 장려합니다.",
    },
  ],
  recruitment: {
    open: true,
    title: "2027학년도 석·박사 과정 대학원생 모집",
    description:
      "전략경영, 디지털 전환(AI), ESG 및 조직혁신 분야에 열정을 가진 예비 연구자(석사·박사·석박사통합과정)를 모집합니다. 관심 있는 지원자는 이력서(CV)와 간략한 연구관심분야(1페이지 내외)를 첨부하여 이메일로 사전 면담을 요청해 주세요.",
  },
};

export const labMembers: LabMember[] = [
  {
    name: "박지훈",
    role: "박사과정",
    interest: "생성형 AI 도입, 기업 디지털 역량, 산업 조직",
    email: "jhpark@university.ac.kr",
  },
  {
    name: "최현우",
    role: "박사과정",
    interest: "ESG 공시 전략, 기업지배구조, 기관투자자 행동",
    email: "hwchoi@university.ac.kr",
  },
  {
    name: "정다은",
    role: "석사과정",
    interest: "최고경영진(TMT) 의사결정, 조직 민첩성",
    email: "dejung@university.ac.kr",
  },
  {
    name: "이서연",
    role: "석사과정",
    interest: "플랫폼 생태계 경쟁, 스타트업 스케일업 전략",
    email: "sylee@university.ac.kr",
  },
  {
    name: "한승민 (2025 박사 졸업)",
    role: "졸업생",
    interest: "기술혁신 및 개방형 혁신",
    placement: "현 OO대학교 경영학부 조교수",
  },
  {
    name: "김유진 (2024 석사 졸업)",
    role: "졸업생",
    interest: "ESG 전략 및 지속가능경영",
    placement: "현 글로벌 전략컨설팅펌 컨설턴트",
  },
];

export const newsList: NewsItem[] = [
  {
    id: "news-1",
    date: "2026.11",
    category: "논문 게재",
    title: "Strategic Management Journal (SMJ) 논문 게재 확정",
    summary:
      "생성형 AI 도입과 글로벌 제조기업의 전략적 쇄신에 관한 공동연구 논문이 Strategic Management Journal에 게재 확정되었습니다.",
  },
  {
    id: "news-2",
    date: "2026.08",
    category: "학회 발표",
    title: "2026 Academy of Management (AOM) 연차학술대회 논문 발표",
    summary:
      "연구실 박사과정 연구원들과 함께 전략적 의사결정에서의 인간-AI 협업 현장실험 연구를 발표하였습니다.",
  },
  {
    id: "news-3",
    date: "2026.05",
    category: "연구과제",
    title: "한국연구재단 중견연구자지원사업(3년) 신규 선정",
    summary:
      "‘AI 전환기 한국 기업의 동적역량 재구축과 글로벌 경쟁력’ 과제로 3년간 연구비를 지원받게 되었습니다.",
  },
  {
    id: "news-4",
    date: "2025.12",
    category: "수상",
    title: "2025 한국경영학회 최우수논문상 수상",
    summary:
      "『경영학연구』에 게재된 ESG 공시 투명성과 장기 혁신성과 연구가 최우수논문상으로 선정되었습니다.",
  },
  {
    id: "news-5",
    date: "2025.09",
    category: "언론·기고",
    title: "동아비즈니스리뷰(DBR) 스페셜 리포트 기고",
    summary:
      "‘AI 시대, 최고경영진이 놓치지 말아야 할 조직 재설계의 3가지 원칙’을 주제로 기고문을 게재하였습니다.",
  },
];
