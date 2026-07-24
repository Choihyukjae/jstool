-- 제이에스툴 PlanetScale(MySQL) 스키마 + 초기 데이터
-- PlanetScale 콘솔 → Branches → main → Console 에서 실행

CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(64) PRIMARY KEY,
  cat VARCHAR(20) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  name VARCHAR(200) NOT NULL,
  price INT NOT NULL,
  description TEXT,
  image VARCHAR(500),
  badges VARCHAR(50) NOT NULL DEFAULT '',   -- 쉼표 구분: BEST,NEW,SALE
  stock TINYINT NOT NULL DEFAULT 1,          -- 1 판매중 / 0 품절
  sort INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_products_cat (cat)
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  oid VARCHAR(64) NOT NULL UNIQUE,           -- 주문번호 (이니시스 OID)
  status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  -- PENDING(결제대기) AWAITING_DEPOSIT(입금대기) PAID(결제완료)
  -- SHIPPING(배송중) DONE(배송완료) CANCELED(취소)
  pay_method VARCHAR(10) NOT NULL,           -- card | bank
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(200),
  postcode VARCHAR(10),
  addr1 VARCHAR(300),
  addr2 VARCHAR(300),
  memo VARCHAR(500),
  subtotal INT NOT NULL,
  shipping INT NOT NULL,
  total INT NOT NULL,
  pg_tid VARCHAR(100),                       -- 이니시스 거래번호
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_id BIGINT NOT NULL,
  product_id VARCHAR(64) NOT NULL,
  product_name VARCHAR(200) NOT NULL,
  price INT NOT NULL,
  qty INT NOT NULL,
  INDEX idx_order_items_order (order_id)
);

CREATE TABLE IF NOT EXISTS inquiries (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  type VARCHAR(20) NOT NULL,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(200),
  message TEXT NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'NEW', -- NEW | DONE
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ── 초기 상품 데이터 ─────────────────────────────────────────
INSERT IGNORE INTO products (id, cat, brand, name, price, badges, description) VALUES
('joplax-tf10n','air','JOPLAX/조플락스','에어건 필터 TF-10N',69600,'BEST','에어건 전용 인라인 필터. 수분·유분·이물질을 제거하여 도장 및 정밀 작업 품질을 높여줍니다.'),
('joplax-airgun','air','JOPLAX/조플락스','에어건 TG-25',31000,'BEST','가볍고 내구성이 뛰어난 알루미늄 바디 에어건. 원터치 커플러 장착으로 탈착이 간편합니다.'),
('joplax-hose-8','air','JOPLAX/조플락스','우레탄 에어호스 8mm×10M',18500,'','유연성이 뛰어난 우레탄 재질의 에어호스. 꼬임이 적어 현장 작업에 적합합니다.'),
('air-coupler-set','air','JSTOOL','원터치 에어커플러 세트 (소켓+플러그)',9800,'','규격 호환 원터치 커플러 세트. 에어 공구 연결부의 표준 규격품입니다.'),
('hyd-jack-2t','air','JSTOOL','유압 자키 2톤',45000,'','차량 정비 및 중량물 리프팅용 유압 자키. 최대 하중 2톤.'),
('dck-kdqf32','power','DCK','20V BL 충전 송풍기 (4.0Ah×1) KDQF32',147500,'BEST','브러시리스 모터 탑재 20V 충전 송풍기. 4.0Ah 배터리 1개 포함, 풍량 조절 가능.'),
('dck-impact-driver','power','DCK','20V BL 충전 임팩트드라이버 (베어툴)',89000,'','최대 토크 200N·m 브러시리스 임팩트드라이버. 배터리 별매 베어툴.'),
('dck-grinder-125','power','DCK','20V BL 충전 그라인더 125mm (베어툴)',98000,'','125mm 디스크 호환 충전 그라인더. 슬라이드 스위치, 킥백 방지 기능.'),
('dck-battery-40','power','DCK','20V 리튬 배터리 4.0Ah',55000,'','DCK 20V 공구 호환 4.0Ah 리튬이온 배터리. 잔량 표시 LED 탑재.'),
('engine-cutter-350','power','JSTOOL','엔진 컷팅기 350mm',385000,'','콘크리트·석재 절단용 2행정 엔진 컷팅기. 14인치 블레이드 호환.'),
('solo-tacker-remover','hand','SOLO/솔로','타카핀 제거기',4000,'BEST','목공·인테리어 현장의 타카핀을 손상 없이 제거하는 전용 공구.'),
('marvel-fish-tape','hand','MARVEL/마벨','단선 요비선 MW-530S',121100,'BEST','전선 입선 작업용 단선 요비선. 탄성과 복원력이 뛰어난 일제 정품.'),
('blackbull-clip','hand','BLACKBULL/블랙불','캐리툴 클립',7200,'BEST','벨트에 걸어 공구를 휴대하는 캐리 클립. 낙하 방지 이중 잠금 구조.'),
('tone-sus-ratchet','hand','TONE/토네','SUS 라쳇 핸들 3/8인치',131000,'BEST','스테인리스 재질 라쳇 핸들. 내식성이 필요한 식품·화학 설비 현장용.'),
('kurokin-driver','hand','KUROKIN/쿠로킨','전공 드라이버 +2×100',13300,'BEST','절연 그립의 전기공사용 드라이버. 자석 팁으로 나사 유지력이 우수합니다.'),
('kurokin-cwl-bg','hand','KUROKIN/쿠로킨','날교체형 플렉시블 기어렌치 CWL-BG',36900,'NEW','헤드 각도 조절이 가능한 플렉시블 기어렌치. 날 교체형으로 다양한 규격 대응.'),
('robostar-plier','hand','ROBOSTAR/로보스터','멀티 커팅 플라이어 200mm',15800,'NEW','절단·압착·벤딩이 한 자루로 가능한 다기능 플라이어.'),
('blackbull-toolbag','hand','BLACKBULL/블랙불','오픈형 툴백 16인치',42000,'','입구가 넓어 공구 수납이 편한 오픈형 툴백. 방수 하드 바닥 적용.'),
('hammer-claw','hand','JSTOOL','빠루망치 450g 미끄럼방지 그립',12500,'','타격면 열처리로 내구성을 높인 빠루망치. 충격 흡수 그립.'),
('zest-stepdrill','cutting','ZEST/제스트','멀티 블랙 스텝드릴 4-32mm',22800,'BEST','박판 홀 가공용 스텝드릴. 블랙 코팅으로 내마모성 강화, 4~32mm 단계 가공.'),
('zest-holesaw-set','cutting','ZEST/제스트','바이메탈 홀소 세트 6PCS',38000,'','목재·철판 겸용 바이메탈 홀소 6종 세트. 아버 포함.'),
('drill-set-hss','cutting','JSTOOL','HSS 철공용 드릴세트 19PCS (1-10mm)',29000,'','고속도강 철공용 드릴 19본 세트. 인덱스 케이스 포함.'),
('grinder-disc-125','cutting','JSTOOL','절단석 125×1.0mm (10매)',8500,'','스테인리스·철재 겸용 박형 절단석 10매 묶음.'),
('endmill-4f','cutting','JSTOOL','초경 엔드밀 4날 10mm',24000,'','머시닝센터·밀링용 초경 엔드밀. TiAlN 코팅.'),
('caliper-150','measure','JSTOOL','디지털 버니어캘리퍼스 150mm',33000,'','0.01mm 분해능 디지털 캘리퍼스. mm/inch 전환, 대형 LCD.'),
('tape-55','measure','BLACKBULL/블랙불','안전 줄자 5.5M×25mm',6900,'NEW','나일론 코팅 블레이드 줄자. 오토락 기능과 충격 방지 케이스.'),
('laser-level-2l','measure','JSTOOL','그린 레이저 레벨기 2라인',78000,'','수평·수직 그린 레이저 레벨기. 자동 보정, 충전식 배터리.'),
('torque-wrench-38','measure','TONE/토네','토크렌치 3/8인치 20-100N·m',145000,'','클릭 방식 토크렌치. 정밀 토크 관리가 필요한 조립 라인용.'),
('weld-rod-26','welding','JSTOOL','용접봉 E4313 2.6mm 5kg',21000,'','일반 구조물용 피복 아크 용접봉. 아크 안정성과 슬래그 제거성 우수.'),
('weld-mask-auto','welding','JSTOOL','자동차광 용접면 (태양광 충전)',39000,'NEW','0.1ms 반응속도 자동차광 용접면. 차광도 조절 가능.'),
('weld-glove','welding','JSTOOL','용접용 가죽장갑 (긴목)',5500,'','내열 소가죽 용접장갑. 팔목까지 보호하는 긴목 타입.'),
('co2-wire-08','welding','JSTOOL','CO2 미그 와이어 0.8mm 5kg',28000,'','CO2 용접기용 솔리드 와이어. 스패터가 적고 비드가 미려합니다.'),
('dsy-sling-2','safety','DSY/동서양','슬링벨트 2인치×1M',2000,'BEST','중량물 인양용 폴리에스터 슬링벨트. KC 인증품, 길이 주문 제작 가능.'),
('dsy-sling-3','safety','DSY/동서양','슬링벨트 3인치×2M',4500,'','3인치 폭 고하중용 슬링벨트. 양단 아이(Eye) 타입.'),
('safety-shoes','safety','JSTOOL','경량 안전화 4인치',46000,'','KCS 인증 경량 안전화. 통기성 메쉬와 논슬립 아웃솔.'),
('safety-glasses','safety','JSTOOL','보안경 김서림방지 (투명)',3800,'','안티포그 코팅 보안경. 자외선 99% 차단.'),
('ear-plug-box','safety','JSTOOL','귀마개 소음방지 (200개입)',25000,'','일회용 폼 귀마개 대용량 박스. NRR 32dB.'),
('work-glove-ntrile','safety','JSTOOL','니트릴 코팅장갑 (10켤레)',9000,'','그립력이 뛰어난 니트릴 반코팅 장갑 10켤레 묶음.');
