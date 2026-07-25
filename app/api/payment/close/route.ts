// 이니시스 결제창 닫기(closeUrl) 처리
const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<script src="https://stdpay.inicis.com/stdjs/INIStdPay_close.js" charset="UTF-8"></script>
</head><body></body></html>`;

export async function GET() {
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

export async function POST() {
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
export const runtime = "edge";
