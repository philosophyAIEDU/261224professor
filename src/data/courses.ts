/**
 * 강의 소개 데이터
 * --------------------------------------------------
 * 학부 및 대학원/MBA 강의 목록을 관리합니다.
 */

export type CourseLevel = "학부" | "대학원 / MBA";

export interface CourseItem {
  code: string;
  title: string;
  englishTitle: string;
  level: CourseLevel;
  semester: string;
  schedule: string;
  description: string;
  topics: string[];
  syllabusUrl?: string;
}

export const courses: CourseItem[] = [
  {
    code: "BUS301",
    title: "경영전략",
    englishTitle: "Strategic Management",
    level: "학부",
    semester: "매년 1·2학기",
    schedule: "화·목 10:30 – 11:45",
    description:
      "기업의 지속가능한 경쟁우위 원천을 분석하고, 산업 구조 분석·핵심역량·다각화·글로벌 전략 등 전략적 의사결정의 핵심 프레임워크를 사례 중심으로 학습합니다.",
    topics: ["산업구조 분석", "자원기반관점(RBV)", "기업 다각화 & M&A", "글로벌 경쟁전략"],
  },
  {
    code: "BUS412",
    title: "디지털 혁신과 플랫폼 전략",
    englishTitle: "Digital Innovation & Platform Strategy",
    level: "학부",
    semester: "2학기",
    schedule: "수 13:30 – 16:15",
    description:
      "네트워크 효과, 양면시장, 생성형 AI 기반 비즈니스 모델 혁신 등 디지털 경제의 핵심 원리를 탐구하고 실제 국내외 테크 기업 사례를 팀 프로젝트로 분석합니다.",
    topics: ["플랫폼 비즈니스 모델", "네트워크 외부성", "AI 기반 전략 혁신", "디지털 전환 사례연구"],
  },
  {
    code: "MBA605",
    title: "최고경영자 전략 세미나 (Case Seminar)",
    englishTitle: "Executive Strategy Seminar",
    level: "대학원 / MBA",
    semester: "1학기",
    schedule: "토 09:30 – 12:30",
    description:
      "하버드 비즈니스 스쿨(HBS) 및 국내 주요 기업 사례를 중심으로 불확실성 하의 최고경영진 의사결정, ESG 전환 전략, 위기 대응 전략을 토론합니다.",
    topics: ["HBS 사례 토론", "ESG 전략과 지배구조", "조직 변혁 리더십", "전략 실행과 성과관리"],
  },
  {
    code: "MGT810",
    title: "전략경영 이론 및 실증연구 방법론",
    englishTitle: "Seminar in Strategic Management Research",
    level: "대학원 / MBA",
    semester: "2학기",
    schedule: "화 16:00 – 18:45",
    description:
      "석·박사 과정 연구자를 대상으로 전략경영 분야의 주요 이론적 패러다임과 최신 SSCI 논문을 비판적으로 리뷰하며, 인과추론 기반의 실증연구 설계 역량을 기릅니다.",
    topics: ["전략경영 핵심 이론", "패널 데이터 & 인과추론", "최신 SMJ/OS 논문 리뷰", "연구 프로포절 작성"],
  },
];
