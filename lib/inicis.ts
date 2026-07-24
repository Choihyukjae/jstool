/**
 * KG이니시스 표준결제(INIStdPay) 서명 유틸
 *
 * 테스트 상점: MID=INIpayTest, signKey=SU5JTElURV9UUklQTEVERVNfS0VZU1RS
 * 실 계약 키 발급 후 INICIS_MID / INICIS_SIGN_KEY 시크릿만 교체하면 됩니다.
 * ※ 필드 구성은 이니시스 최신 연동 가이드와 대조 검증 필요.
 */

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export interface InicisPayParams {
  version: string;
  gopaymethod: string;
  mid: string;
  oid: string;
  price: string;
  timestamp: string;
  use_chkfake: string;
  signature: string;
  verification: string;
  mKey: string;
  currency: string;
  goodname: string;
  buyername: string;
  buyertel: string;
  buyeremail: string;
  returnUrl: string;
  closeUrl: string;
  acceptmethod: string;
}

/** 결제창 호출용 파라미터 생성 */
export async function buildPayParams(opts: {
  mid: string;
  signKey: string;
  oid: string;
  price: number;
  goodname: string;
  buyername: string;
  buyertel: string;
  buyeremail: string;
  siteUrl: string;
}): Promise<InicisPayParams> {
  const timestamp = String(Date.now());
  const price = String(opts.price);
  const signature = await sha256Hex(`oid=${opts.oid}&price=${price}&timestamp=${timestamp}`);
  const verification = await sha256Hex(
    `oid=${opts.oid}&price=${price}&signKey=${opts.signKey}&timestamp=${timestamp}`,
  );
  const mKey = await sha256Hex(opts.signKey);

  return {
    version: "1.0",
    gopaymethod: "Card:DirectBank:VBank",
    mid: opts.mid,
    oid: opts.oid,
    price,
    timestamp,
    use_chkfake: "Y",
    signature,
    verification,
    mKey,
    currency: "WON",
    goodname: opts.goodname,
    buyername: opts.buyername,
    buyertel: opts.buyertel,
    buyeremail: opts.buyeremail,
    returnUrl: `${opts.siteUrl}/api/payment/return`,
    closeUrl: `${opts.siteUrl}/api/payment/close`,
    acceptmethod: "below1000",
  };
}

/** 인증 결과(authToken)로 승인 요청 파라미터 생성 */
export async function buildApproveParams(opts: {
  mid: string;
  signKey: string;
  authToken: string;
}): Promise<Record<string, string>> {
  const timestamp = String(Date.now());
  const signature = await sha256Hex(`authToken=${opts.authToken}&timestamp=${timestamp}`);
  const verification = await sha256Hex(
    `authToken=${opts.authToken}&signKey=${opts.signKey}&timestamp=${timestamp}`,
  );
  return {
    mid: opts.mid,
    authToken: opts.authToken,
    timestamp,
    signature,
    verification,
    charset: "UTF-8",
    format: "JSON",
  };
}
