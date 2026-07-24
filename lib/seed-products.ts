import type { Product } from "./types";

/* js-tool.co.kr 참고 가데이터. PlanetScale 연결 전 목업 모드에서 사용 (schema.sql과 동일 내용) */

const T = "2026-07-01 00:00:00";

export const SEED_PRODUCTS: Product[] = [
  // ── 에어·유압 ──
  { id: "joplax-tf10n", cat: "air", brand: "JOPLAX/조플락스", name: "에어건 필터 TF-10N", price: 69600, badges: "BEST", description: "에어건 전용 인라인 필터. 수분·유분·이물질을 제거하여 도장 및 정밀 작업 품질을 높여줍니다.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "joplax-airgun", cat: "air", brand: "JOPLAX/조플락스", name: "에어건 TG-25", price: 31000, badges: "BEST", description: "가볍고 내구성이 뛰어난 알루미늄 바디 에어건. 원터치 커플러 장착으로 탈착이 간편합니다.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "joplax-hose-8", cat: "air", brand: "JOPLAX/조플락스", name: "우레탄 에어호스 8mm×10M", price: 18500, badges: "", description: "유연성이 뛰어난 우레탄 재질의 에어호스. 꼬임이 적어 현장 작업에 적합합니다.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "air-coupler-set", cat: "air", brand: "JSTOOL", name: "원터치 에어커플러 세트 (소켓+플러그)", price: 9800, badges: "", description: "규격 호환 원터치 커플러 세트. 에어 공구 연결부의 표준 규격품입니다.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "hyd-jack-2t", cat: "air", brand: "JSTOOL", name: "유압 자키 2톤", price: 45000, badges: "", description: "차량 정비 및 중량물 리프팅용 유압 자키. 최대 하중 2톤.", image: null, stock: 1, sort: 0, created_at: T },
  // ── 전동·엔진 ──
  { id: "dck-kdqf32", cat: "power", brand: "DCK", name: "20V BL 충전 송풍기 (4.0Ah×1) KDQF32", price: 147500, badges: "BEST", description: "브러시리스 모터 탑재 20V 충전 송풍기. 4.0Ah 배터리 1개 포함, 풍량 조절 가능.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "dck-impact-driver", cat: "power", brand: "DCK", name: "20V BL 충전 임팩트드라이버 (베어툴)", price: 89000, badges: "", description: "최대 토크 200N·m 브러시리스 임팩트드라이버. 배터리 별매 베어툴.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "dck-grinder-125", cat: "power", brand: "DCK", name: "20V BL 충전 그라인더 125mm (베어툴)", price: 98000, badges: "", description: "125mm 디스크 호환 충전 그라인더. 슬라이드 스위치, 킥백 방지 기능.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "dck-battery-40", cat: "power", brand: "DCK", name: "20V 리튬 배터리 4.0Ah", price: 55000, badges: "", description: "DCK 20V 공구 호환 4.0Ah 리튬이온 배터리. 잔량 표시 LED 탑재.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "engine-cutter-350", cat: "power", brand: "JSTOOL", name: "엔진 컷팅기 350mm", price: 385000, badges: "", description: "콘크리트·석재 절단용 2행정 엔진 컷팅기. 14인치 블레이드 호환.", image: null, stock: 1, sort: 0, created_at: T },
  // ── 작업공구 ──
  { id: "solo-tacker-remover", cat: "hand", brand: "SOLO/솔로", name: "타카핀 제거기", price: 4000, badges: "BEST", description: "목공·인테리어 현장의 타카핀을 손상 없이 제거하는 전용 공구.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "marvel-fish-tape", cat: "hand", brand: "MARVEL/마벨", name: "단선 요비선 MW-530S", price: 121100, badges: "BEST", description: "전선 입선 작업용 단선 요비선. 탄성과 복원력이 뛰어난 일제 정품.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "blackbull-clip", cat: "hand", brand: "BLACKBULL/블랙불", name: "캐리툴 클립", price: 7200, badges: "BEST", description: "벨트에 걸어 공구를 휴대하는 캐리 클립. 낙하 방지 이중 잠금 구조.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "tone-sus-ratchet", cat: "hand", brand: "TONE/토네", name: "SUS 라쳇 핸들 3/8인치", price: 131000, badges: "BEST", description: "스테인리스 재질 라쳇 핸들. 내식성이 필요한 식품·화학 설비 현장용.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "kurokin-driver", cat: "hand", brand: "KUROKIN/쿠로킨", name: "전공 드라이버 +2×100", price: 13300, badges: "BEST", description: "절연 그립의 전기공사용 드라이버. 자석 팁으로 나사 유지력이 우수합니다.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "kurokin-cwl-bg", cat: "hand", brand: "KUROKIN/쿠로킨", name: "날교체형 플렉시블 기어렌치 CWL-BG", price: 36900, badges: "NEW", description: "헤드 각도 조절이 가능한 플렉시블 기어렌치. 날 교체형으로 다양한 규격 대응.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "robostar-plier", cat: "hand", brand: "ROBOSTAR/로보스터", name: "멀티 커팅 플라이어 200mm", price: 15800, badges: "NEW", description: "절단·압착·벤딩이 한 자루로 가능한 다기능 플라이어.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "blackbull-toolbag", cat: "hand", brand: "BLACKBULL/블랙불", name: "오픈형 툴백 16인치", price: 42000, badges: "", description: "입구가 넓어 공구 수납이 편한 오픈형 툴백. 방수 하드 바닥 적용.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "hammer-claw", cat: "hand", brand: "JSTOOL", name: "빠루망치 450g 미끄럼방지 그립", price: 12500, badges: "", description: "타격면 열처리로 내구성을 높인 빠루망치. 충격 흡수 그립.", image: null, stock: 1, sort: 0, created_at: T },
  // ── 절삭공구 ──
  { id: "zest-stepdrill", cat: "cutting", brand: "ZEST/제스트", name: "멀티 블랙 스텝드릴 4-32mm", price: 22800, badges: "BEST", description: "박판 홀 가공용 스텝드릴. 블랙 코팅으로 내마모성 강화, 4~32mm 단계 가공.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "zest-holesaw-set", cat: "cutting", brand: "ZEST/제스트", name: "바이메탈 홀소 세트 6PCS", price: 38000, badges: "", description: "목재·철판 겸용 바이메탈 홀소 6종 세트. 아버 포함.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "drill-set-hss", cat: "cutting", brand: "JSTOOL", name: "HSS 철공용 드릴세트 19PCS (1-10mm)", price: 29000, badges: "", description: "고속도강 철공용 드릴 19본 세트. 인덱스 케이스 포함.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "grinder-disc-125", cat: "cutting", brand: "JSTOOL", name: "절단석 125×1.0mm (10매)", price: 8500, badges: "", description: "스테인리스·철재 겸용 박형 절단석 10매 묶음.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "endmill-4f", cat: "cutting", brand: "JSTOOL", name: "초경 엔드밀 4날 10mm", price: 24000, badges: "", description: "머시닝센터·밀링용 초경 엔드밀. TiAlN 코팅.", image: null, stock: 1, sort: 0, created_at: T },
  // ── 측정공구 ──
  { id: "caliper-150", cat: "measure", brand: "JSTOOL", name: "디지털 버니어캘리퍼스 150mm", price: 33000, badges: "", description: "0.01mm 분해능 디지털 캘리퍼스. mm/inch 전환, 대형 LCD.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "tape-55", cat: "measure", brand: "BLACKBULL/블랙불", name: "안전 줄자 5.5M×25mm", price: 6900, badges: "NEW", description: "나일론 코팅 블레이드 줄자. 오토락 기능과 충격 방지 케이스.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "laser-level-2l", cat: "measure", brand: "JSTOOL", name: "그린 레이저 레벨기 2라인", price: 78000, badges: "", description: "수평·수직 그린 레이저 레벨기. 자동 보정, 충전식 배터리.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "torque-wrench-38", cat: "measure", brand: "TONE/토네", name: "토크렌치 3/8인치 20-100N·m", price: 145000, badges: "", description: "클릭 방식 토크렌치. 정밀 토크 관리가 필요한 조립 라인용.", image: null, stock: 1, sort: 0, created_at: T },
  // ── 용접자재 ──
  { id: "weld-rod-26", cat: "welding", brand: "JSTOOL", name: "용접봉 E4313 2.6mm 5kg", price: 21000, badges: "", description: "일반 구조물용 피복 아크 용접봉. 아크 안정성과 슬래그 제거성 우수.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "weld-mask-auto", cat: "welding", brand: "JSTOOL", name: "자동차광 용접면 (태양광 충전)", price: 39000, badges: "NEW", description: "0.1ms 반응속도 자동차광 용접면. 차광도 조절 가능.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "weld-glove", cat: "welding", brand: "JSTOOL", name: "용접용 가죽장갑 (긴목)", price: 5500, badges: "", description: "내열 소가죽 용접장갑. 팔목까지 보호하는 긴목 타입.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "co2-wire-08", cat: "welding", brand: "JSTOOL", name: "CO2 미그 와이어 0.8mm 5kg", price: 28000, badges: "", description: "CO2 용접기용 솔리드 와이어. 스패터가 적고 비드가 미려합니다.", image: null, stock: 1, sort: 0, created_at: T },
  // ── 산업·안전용품 ──
  { id: "dsy-sling-2", cat: "safety", brand: "DSY/동서양", name: "슬링벨트 2인치×1M", price: 2000, badges: "BEST", description: "중량물 인양용 폴리에스터 슬링벨트. KC 인증품, 길이 주문 제작 가능.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "dsy-sling-3", cat: "safety", brand: "DSY/동서양", name: "슬링벨트 3인치×2M", price: 4500, badges: "", description: "3인치 폭 고하중용 슬링벨트. 양단 아이(Eye) 타입.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "safety-shoes", cat: "safety", brand: "JSTOOL", name: "경량 안전화 4인치", price: 46000, badges: "", description: "KCS 인증 경량 안전화. 통기성 메쉬와 논슬립 아웃솔.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "safety-glasses", cat: "safety", brand: "JSTOOL", name: "보안경 김서림방지 (투명)", price: 3800, badges: "", description: "안티포그 코팅 보안경. 자외선 99% 차단.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "ear-plug-box", cat: "safety", brand: "JSTOOL", name: "귀마개 소음방지 (200개입)", price: 25000, badges: "", description: "일회용 폼 귀마개 대용량 박스. NRR 32dB.", image: null, stock: 1, sort: 0, created_at: T },
  { id: "work-glove-ntrile", cat: "safety", brand: "JSTOOL", name: "니트릴 코팅장갑 (10켤레)", price: 9000, badges: "", description: "그립력이 뛰어난 니트릴 반코팅 장갑 10켤레 묶음.", image: null, stock: 1, sort: 0, created_at: T },
];
