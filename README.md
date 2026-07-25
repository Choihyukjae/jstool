# 제이에스툴 (JSTOOL) — js-tool.co.kr

Next.js 15 (App Router) 기반 산업공구 쇼핑몰. Cloudflare에 배포하고 DB는 PlanetScale을 사용합니다.

## 기술 스택

- **프론트/백엔드**: Next.js 15 + TypeScript (App Router, 동적 라우트는 Edge 런타임)
- **배포**: Cloudflare Pages — `@cloudflare/next-on-pages` 어댑터
- **DB**: PlanetScale (MySQL) — `@planetscale/database` 서버리스 드라이버 (HTTP 기반, 엣지 호환).
  접속 정보 미설정 시 자동으로 가데이터(메모리) 모드로 동작
- **결제**: KG이니시스 표준결제(INIStdPay) + 무통장입금

## 주요 기능

| 구분 | 기능 |
|---|---|
| 쇼핑몰 | 메인(배너/BEST/NEW), 카테고리별 목록, 검색, 정렬, 페이지네이션, 상품 상세, 장바구니(localStorage), 주문/결제, 주문조회(주문번호+연락처), 견적문의, 안내/약관 페이지 |
| 결제 | 이니시스 표준결제(카드/계좌이체/가상계좌), 무통장입금. 서버에서 금액 재검증, 승인 실패 시 망취소 |
| 관리자 (`/admin`) | 대시보드, 상품 등록/수정/삭제, 주문 상태 관리(입금대기→결제완료→배송중→배송완료), 문의 처리 |

## 초기 설정

### 1. PlanetScale

1. PlanetScale에서 DB 생성 (예: `jstool`)
2. 콘솔(Branches → main → Console)에서 `schema.sql` 내용 실행 → 테이블 + 초기 상품 38개 생성
3. Connect → 드라이버 `@planetscale/database` 선택 → host/username/password 복사

### 2. 로컬 개발

`.dev.vars`에 PlanetScale 접속 정보 입력 후:

```bash
npm install
npm run dev        # http://localhost:3000
```

관리자: http://localhost:3000/admin (비밀번호는 `.dev.vars`의 `ADMIN_PASSWORD`, 기본 admin1234)

### 3. Cloudflare Pages 배포 (Git 연동)

Pages 프로젝트 → Settings → Build & deployments:

| 항목 | 값 |
|---|---|
| Build command | `npx @cloudflare/next-on-pages@1` |
| Build output directory | `.vercel/output/static` |

Settings → Functions → Compatibility flags에 `nodejs_compat` 추가 (Production/Preview 모두).

환경변수는 Settings → Variables and Secrets에 등록:
`ADMIN_PASSWORD`, `ADMIN_SECRET`(긴 랜덤 문자열), `SITE_URL`(배포 주소),
그리고 PlanetScale 준비되면 `DATABASE_HOST/USERNAME/PASSWORD`,
이니시스 키 나오면 `INICIS_MID`, `INICIS_SIGN_KEY`.

이후 `git push`마다 자동 배포. CLI 배포는 `npm run deploy` (wrangler 로그인 필요).
Custom Domain에서 `js-tool.co.kr` 연결 (DNS를 Cloudflare로 이전).

> 참고: 로컬 Windows에서 `npm run pages:build`는 심볼릭 링크 권한 문제로 실패할 수
> 있습니다(어댑터의 알려진 Windows 한계). Pages CI(리눅스)에서는 정상 빌드됩니다.

### 4. KG이니시스 실키 적용

키 발급 후 `INICIS_MID`, `INICIS_SIGN_KEY` 시크릿만 교체하면 됩니다.
이니시스 상점관리자에서 **결제 도메인 등록**(js-tool.co.kr)도 필요합니다.
`lib/inicis.ts`의 서명 필드는 최신 연동 가이드와 대조 확인하세요.ㅇㅇ

## 구조

```
app/
├── (shop)/            # 쇼핑몰 (헤더/푸터 공통 레이아웃)
│   ├── page.tsx           메인
│   ├── products/          상품 목록 (검색/정렬/페이지네이션)
│   ├── product/[id]/      상품 상세
│   ├── cart/  checkout/   장바구니 → 주문/결제
│   ├── order/             주문조회, complete(완료), fail(실패)
│   └── inquiry, company, guide, support, terms, privacy
├── admin/
│   ├── login/             관리자 로그인
│   └── (panel)/           대시보드, products, orders, inquiries (세션 가드)
└── api/
    ├── products           장바구니용 상품 조회
    ├── payment/           prepare(주문생성+결제파라미터), return(승인), close
    ├── order-lookup       주문조회
    ├── inquiry            문의 접수
    └── admin/             login/logout, products CRUD, orders/inquiries 상태 변경
lib/       db(PlanetScale), auth(HMAC 세션), inicis(서명), cart, categories, format
schema.sql PlanetScale 스키마 + 초기 상품 데이터
```

## 추후 과제

- 상품 이미지 업로드 (현재 URL 입력 방식 → Cloudflare R2 + 업로드 UI)
- 이니시스 가상계좌 입금통보(노티) URL 연동
- 회원가입/로그인 (비회원 주문은 이미 동작)
- 주문 취소/환불 API (이니시스 취소 연동)
