export function won(n: number): string {
  return n.toLocaleString("ko-KR") + "원";
}

export function formatDate(iso: string): string {
  // D1의 datetime('now')는 UTC → KST 변환
  const d = new Date(iso.replace(" ", "T") + "Z");
  return d.toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
