export interface BMCElement {
  id: string;
  name: string;
  shortName: string;
  description: string;
  question: string;
  example: string;
}

export const bmcElements: BMCElement[] = [
  {
    id: 'cs',
    name: '고객 세그먼트 (Customer Segments)',
    shortName: 'Customer Segments',
    description: '기업이 가치를 제공하고자 하는 가장 중요한 고객 그룹',
    question: '우리의 제품이나 서비스를 이용할 핵심 고객은 누구입니까? 그들의 특징은 무엇인가요?',
    example: '예: 바쁜 일상으로 요리할 시간이 부족한 20~30대 1인 가구 직장인, 건강한 식단을 원하는 40대 주부 등',
  },
  {
    id: 'vp',
    name: '가치 제안 (Value Propositions)',
    shortName: 'Value Propositions',
    description: '특정 고객 세그먼트가 필요로 하는 가치를 창출하는 제품이나 서비스의 조합',
    question: '우리가 고객에게 제공하는 핵심 가치는 무엇입니까? 고객의 어떤 문제를 해결해주나요?',
    example: '예: 언제 어디서나 즐길 수 있는 고품질 홈트레이닝 VOD, 신선한 유기농 식재료 당일 새벽 배송 등',
  },
  {
    id: 'ch',
    name: '채널 (Channels)',
    shortName: 'Channels',
    description: '기업이 고객 세그먼트와 소통하고 가치 제안을 전달하는 방법',
    question: '고객에게 우리의 가치 제안을 어떻게 전달할 것입니까? 어떤 채널을 통해 고객과 소통하나요?',
    example: '예: 자사 모바일 앱, 인스타그램/유튜브 등 SNS 채널, 오프라인 팝업 스토어, 뉴스레터 등',
  },
  {
    id: 'cr',
    name: '고객 관계 (Customer Relationships)',
    shortName: 'Customer Relationships',
    description: '기업이 특정 고객 세그먼트와 맺고 유지하는 관계의 유형',
    question: '고객과 어떤 형태의 관계를 맺고 유지할 것입니까? (예: 개인 지원, 자동화 서비스, 커뮤니티 등)',
    example: '예: 24시간 챗봇 CS 지원, VIP 고객 전용 커뮤니티 운영, 1:1 맞춤형 컨설팅 제공 등',
  },
  {
    id: 'rs',
    name: '수익원 (Revenue Streams)',
    shortName: 'Revenue Streams',
    description: '기업이 각 고객 세그먼트로부터 창출하는 현금',
    question: '고객은 어떤 가치를 위해 기꺼이 돈을 지불합니까? 수익은 어떻게 창출되나요?',
    example: '예: 월 9,900원 프리미엄 구독료, 건당 판매 수수료 10%, 앱 내 광고 수익 등',
  },
  {
    id: 'kr',
    name: '핵심 자원 (Key Resources)',
    shortName: 'Key Resources',
    description: '비즈니스 모델을 작동시키는 데 필요한 가장 중요한 자산',
    question: '우리의 가치 제안을 실현하기 위해 꼭 필요한 물리적, 재무적, 지적, 인적 자원은 무엇입니까?',
    example: '예: 자체 개발한 AI 추천 알고리즘(지적 자원), 10만 명의 활성 사용자 데이터, 대규모 물류 창고 등',
  },
  {
    id: 'ka',
    name: '핵심 활동 (Key Activities)',
    shortName: 'Key Activities',
    description: '비즈니스 모델을 작동시키기 위해 기업이 반드시 수행해야 하는 가장 중요한 일',
    question: '우리의 비즈니스가 성공하기 위해 반드시 수행해야 하는 핵심 활동은 무엇입니까?',
    example: '예: 지속적인 앱 UI/UX 개선, 신규 오리지널 콘텐츠 기획 및 제작, 퍼포먼스 마케팅 등',
  },
  {
    id: 'kp',
    name: '핵심 파트너십 (Key Partnerships)',
    shortName: 'Key Partnerships',
    description: '비즈니스 모델을 작동시키는 공급업체 및 파트너의 네트워크',
    question: '우리의 핵심 파트너와 주요 공급업체는 누구입니까? 그들로부터 어떤 자원이나 활동을 얻나요?',
    example: '예: 안정적인 결제를 위한 PG사, 빠른 배송을 담당하는 외부 물류 업체, 콘텐츠를 제공하는 크리에이터 등',
  },
  {
    id: 'cost',
    name: '비용 구조 (Cost Structure)',
    shortName: 'Cost Structure',
    description: '비즈니스 모델을 운영하는 데 발생하는 모든 비용',
    question: '우리의 비즈니스 모델을 운영하는 데 가장 중요한 비용은 무엇입니까? 어떤 자원과 활동에 가장 많은 비용이 드나요?',
    example: '예: 클라우드 서버 유지보수 비용, 초기 마케팅 및 광고 집행비, 핵심 개발 인력 인건비 등',
  }
];
