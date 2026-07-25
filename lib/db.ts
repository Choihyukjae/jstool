import { connect, type Connection, type ExecutedQuery } from "@planetscale/database";
import { getRequestContext } from "@cloudflare/next-on-pages";

// KG이니시스 공식 테스트 상점 (누구나 사용 가능한 공개 키).
// 실 계약 키가 나오면 Cloudflare Pages 환경변수 INICIS_MID / INICIS_SIGN_KEY 만
// 등록하면 아래 fallback 대신 그 값을 쓴다. (코드 수정 불필요)
const INICIS_TEST_MID = "INIpayTest";
const INICIS_TEST_SIGN_KEY = "SU5JTElURV9UUklQTEVERVNfS0VZU1RS";

/**
 * Cloudflare 런타임 환경변수를 반환한다.
 * 이니시스 키는 환경변수가 비어 있으면 공개 테스트 키로 채워, 키 설정 없이도
 * 결제창 테스트가 가능하게 한다. (그 외 값은 그대로 전달)
 */
export function getEnv(): CloudflareEnv {
  const env = getRequestContext().env as CloudflareEnv;
  return {
    ...env,
    INICIS_MID: env.INICIS_MID || INICIS_TEST_MID,
    INICIS_SIGN_KEY: env.INICIS_SIGN_KEY || INICIS_TEST_SIGN_KEY,
  };
}

export function getDB(): Connection {
  const env = getEnv();
  return connect({
    host: env.DATABASE_HOST,
    username: env.DATABASE_USERNAME,
    password: env.DATABASE_PASSWORD,
  });
}

export async function query<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  const res = await getDB().execute(sql, params);
  return res.rows as T[];
}

export async function queryOne<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = [],
): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}

export async function exec(sql: string, params: unknown[] = []): Promise<ExecutedQuery> {
  return getDB().execute(sql, params);
}
