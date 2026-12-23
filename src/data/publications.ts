/**
 * 연구 분야 및 논문·저서 데이터
 * --------------------------------------------------
 * 새 논문이 게재되면 publications 배열 맨 위에 항목을 추가하세요.
 */

export type PublicationCategory =
  | "국제학술지 (SSCI)"
  | "국내학술지 (KCI)"
  | "진행 중 연구 (Working Paper)"
  | "저서 및 역서";

export type ResearchField =
  | "기업전략"
  | "디지털 전환"
  | "ESG 경영"
  | "조직혁신";

export interface ResearchArea {
  id: ResearchField;
  title: string;
  englishTitle: string;
  summary: string;
  topics: string[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  category: PublicationCategory;
  field: ResearchField;
  badge?: string;
  abstract: string;
  doi?: string;
  link?: string;
  bibtex?: string;
}

export const researchAreas: ResearchArea[] = [
  {
    id: "기업전략",
    title: "기업전략 및 경쟁우위",
    englishTitle: "Corporate Strategy & Competitive Advantage",
    summary:
      "다각화, M&A, 전략적 제휴 등 기업 수준의 의사결정이 장기적 성과와 기업가치에 미치는 영향을 실증 분석합니다.",
    topics: ["사업 포트폴리오 재편", "전략적 제휴 네트워크", "글로벌 시장 진입 전략"],
  },
  {
    id: "디지털 전환",
    title: "디지털 전환과 AI 전략",
    englishTitle: "Digital Transformation & AI Strategy",
    summary:
      "생성형 AI와 플랫폼 생태계의 확산 속에서 전통 기업이 비즈니스 모델을 혁신하고 디지털 역량을 내재화하는 경로를 연구합니다.",
    topics: ["생성형 AI 도입과 생산성", "플랫폼 생태계 경쟁", "데이터 기반 의사결정"],
  },
  {
    id: "ESG 경영",
    title: "ESG 및 지속가능경영",
    englishTitle: "ESG & Corporate Sustainability",
    summary:
      "환경·사회·지배구조(ESG) 전략이 이해관계자 신뢰, 자본비용, 장기적 재무성과로 연결되는 구조적 메커니즘을 규명합니다.",
    topics: ["탄소중립 전환 전략", "이사회 다양성과 지배구조", "그린워싱과 시장 반응"],
  },
  {
    id: "조직혁신",
    title: "조직혁신과 동적역량",
    englishTitle: "Organizational Innovation & Dynamic Capabilities",
    summary:
      "불확실성이 높은 환경에서 조직이 탐색(Exploration)과 활용(Exploitation)의 균형을 유지하며 혁신을 창출하는 조건을 탐구합니다.",
    topics: ["양손잡이 조직", "최고경영진(TMT) 인지 특성", "개방형 혁신과 지식 이전"],
  },
];

export const publications: Publication[] = [
  {
    id: "pub-2026-1",
    title:
      "Generative AI Adoption and Strategic Renewal: Evidence from Global Manufacturing Firms",
    authors: "Kim, M.-S., Park, J. H., & Lee, S. Y.",
    journal: "Strategic Management Journal (Forthcoming)",
    year: 2026,
    category: "국제학술지 (SSCI)",
    field: "디지털 전환",
    badge: "FT50 · SSCI Q1",
    abstract:
      "글로벌 제조기업의 생성형 AI 도입이 단순 운영 효율성을 넘어 핵심 비즈니스 모델의 전략적 쇄신으로 이어지기 위한 조직적 선행요인을 종단 패널 데이터로 검증합니다.",
    doi: "10.1002/smj.0000",
    link: "https://doi.org",
    bibtex: `@article{kim2026generative,
  title={Generative AI Adoption and Strategic Renewal: Evidence from Global Manufacturing Firms},
  author={Kim, Min-Soo and Park, Ji-Hoon and Lee, Seo-Yeon},
  journal={Strategic Management Journal},
  year={2026}
}`,
  },
  {
    id: "pub-2025-1",
    title:
      "ESG 공시 투명성과 기업의 장기 혁신성과: 기관투자자 지분율의 조절효과를 중심으로",
    authors: "김민수, 최현우",
    journal: "경영학연구, 제54권 제3호, pp. 412–439",
    year: 2025,
    category: "국내학술지 (KCI)",
    field: "ESG 경영",
    badge: "최우수논문상 · KCI 우수등재",
    abstract:
      "국내 유가증권시장 상장기업의 ESG 공시 수준이 R&D 투자 지속성과 특허의 질적 성과에 미치는 영향을 분석하고, 장기 지향 기관투자자의 모니터링 역할을 규명하였습니다.",
    link: "https://www.kci.go.kr",
    bibtex: `@article{kim2025esg,
  title={ESG 공시 투명성과 기업의 장기 혁신성과: 기관투자자 지분율의 조절효과를 중심으로},
  author={김민수 and 최현우},
  journal={경영학연구},
  volume={54},
  number={3},
  pages={412--439},
  year={2025}
}`,
  },
  {
    id: "pub-2024-1",
    title:
      "Platform Ecosystem Complementors and Value Capture under Regulatory Shifts",
    authors: "Kim, M.-S., & Chen, L.",
    journal: "Research Policy, 53(4), 104982",
    year: 2024,
    category: "국제학술지 (SSCI)",
    field: "기업전략",
    badge: "FT50 · SSCI Q1",
    abstract:
      "플랫폼 규제 환경 변화가 생태계 보완재 기업(Complementors)의 멀티호밍 전략과 가치 포획 구조에 미치는 영향을 자연실험 설계를 통해 실증 분석하였습니다.",
    doi: "10.1016/j.respol.2024.104982",
    link: "https://doi.org",
    bibtex: `@article{kim2024platform,
  title={Platform Ecosystem Complementors and Value Capture under Regulatory Shifts},
  author={Kim, Min-Soo and Chen, Lin},
  journal={Research Policy},
  volume={53},
  number={4},
  pages={104982},
  year={2024}
}`,
  },
  {
    id: "pub-2024-2",
    title:
      "최고경영진의 디지털 역량과 기업의 양손잡이 혁신: 조직 민첩성의 매개효과",
    authors: "김민수, 정다은, 이준호",
    journal: "전략경영연구, 제27권 제2호, pp. 85–112",
    year: 2024,
    category: "국내학술지 (KCI)",
    field: "조직혁신",
    badge: "KCI 등재",
    abstract:
      "최고경영진(TMT)의 디지털 경험과 인지적 다양성이 탐색적·활용적 혁신의 동시 추구에 미치는 영향을 국내 중견·대기업 설문 및 재무 결합 자료로 검증하였습니다.",
    link: "https://www.kci.go.kr",
  },
  {
    id: "pub-2023-1",
    title:
      "Symbolic vs. Substantive Sustainability: Market Reactions to Carbon Neutrality Pledges",
    authors: "Kim, M.-S., & Kang, H.",
    journal: "Journal of Business Ethics, 186(2), 341–360",
    year: 2023,
    category: "국제학술지 (SSCI)",
    field: "ESG 경영",
    badge: "FT50 · SSCI Q1",
    abstract:
      "기업의 탄소중립 선언이 실질적 투자 계획과 결합된 경우와 상징적 선언에 그친 경우에 대해 자본시장과 이해관계자가 어떻게 차별적으로 반응하는지 사건연구 방법론으로 분석했습니다.",
    doi: "10.1007/s10551-023-00000-0",
    link: "https://doi.org",
  },
  {
    id: "pub-2026-wp",
    title:
      "Human-AI Collaboration in Strategic Decision-Making: A Field Experiment with Executive Teams",
    authors: "Kim, M.-S., & Han, S.",
    journal: "Under 2nd Round Review at Organization Science",
    year: 2026,
    category: "진행 중 연구 (Working Paper)",
    field: "조직혁신",
    badge: "R&R",
    abstract:
      "실제 기업 임원진을 대상으로 한 현장실험을 통해 AI 의사결정 보조 도구가 전략적 대안 탐색 범위와 팀 내 합의 도출 과정에 미치는 인과적 효과를 검증하고 있습니다.",
  },
  {
    id: "pub-2023-book",
    title: "디지털 전환 시대의 전략경영: 이론, 사례, 그리고 실행 프레임워크",
    authors: "김민수 단독 저서",
    journal: "박영사 (ISBN 979-11-0000-000-0)",
    year: 2023,
    category: "저서 및 역서",
    field: "기업전략",
    badge: "학술원 우수학술도서",
    abstract:
      "고전적 전략경영 이론을 AI·플랫폼·ESG 시대의 국내외 최신 기업 사례와 결합하여 학부생, MBA 및 실무자가 활용할 수 있도록 정리한 전략경영 개론서입니다.",
  },
];
