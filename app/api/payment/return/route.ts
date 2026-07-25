import { NextRequest } from "next/server";
import { getEnv } from "@/lib/db";
import { getOrderByOid, setOrderPaid } from "@/lib/store";
import { buildApproveParams } from "@/lib/inicis";

/**
 * 이니시스 표준결제 인증 결과 수신 (returnUrl)
 * 인증 성공 시 authUrl로 승인 요청 후 주문 상태를 갱신한다.
 * 결제창이 iframe/팝업으로 뜨므로 최종 이동은 top window 리다이렉트 스크립트로 처리.
 */
export async function POST(req: NextRequest) {
  const env = getEnv();
  const form = await req.formData();
  const resultCode = String(form.get("resultCode") ?? "");
  const resultMsg = String(form.get("resultMsg") ?? "");
  const authToken = String(form.get("authToken") ?? "");
  const authUrl = String(form.get("authUrl") ?? "");
  const netCancelUrl = String(form.get("netCancelUrl") ?? "");
  const orderNumber = String(form.get("orderNumber") ?? form.get("oid") ?? "");

  const fail = (msg: string, oid?: string) =>
    htmlRedirect(`${env.SITE_URL}/order/fail?msg=${encodeURIComponent(msg)}${oid ? `&oid=${oid}` : ""}`);

  if (resultCode !== "0000" || !authToken || !authUrl) {
    return fail(resultMsg || "결제 인증에 실패했습니다.", orderNumber);
  }

  // 승인 요청
  const approveParams = await buildApproveParams({
    mid: env.INICIS_MID,
    signKey: env.INICIS_SIGN_KEY,
    authToken,
  });

  let approve: Record<string, string>;
  try {
    const res = await fetch(authUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(approveParams).toString(),
    });
    approve = (await res.json()) as Record<string, string>;
  } catch {
    // 승인 통신 실패 시 망취소 시도
    if (netCancelUrl) {
      await fetch(netCancelUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(approveParams).toString(),
      }).catch(() => {});
    }
    return fail("결제 승인 통신에 실패했습니다. 다시 시도해 주세요.", orderNumber);
  }

  if (approve.resultCode !== "0000") {
    return fail(approve.resultMsg || "결제 승인에 실패했습니다.", orderNumber);
  }

  const oid = approve.MOID || orderNumber;
  const tid = approve.tid ?? "";
  const paidAmount = Number(approve.TotPrice ?? 0);

  // 주문 검증: 존재 + 금액 일치
  const order = await getOrderByOid(oid);
  if (!order || Number(order.total) !== paidAmount) {
    // 금액 불일치 → 망취소
    if (netCancelUrl) {
      await fetch(netCancelUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(approveParams).toString(),
      }).catch(() => {});
    }
    return fail("주문 금액이 일치하지 않아 결제가 취소되었습니다.", oid);
  }

  await setOrderPaid(oid, tid);

  return htmlRedirect(`${env.SITE_URL}/order/complete?oid=${oid}&clear=1`);
}

function htmlRedirect(url: string): Response {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>
<script>
  try { window.top.location.href = ${JSON.stringify(url)}; }
  catch (e) { location.href = ${JSON.stringify(url)}; }
</script>
</body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
export const runtime = "edge";
