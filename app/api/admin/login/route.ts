import { NextResponse } from 'next/server';
import { signAdminToken, COOKIE_MAX_AGE, COOKIE_NAME } from '../../../../lib/auth';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const { password } = body as { password?: string };
  const adminPw = process.env.ADMIN_PASSWORD;
  if (!adminPw) {
    return NextResponse.json({ error: 'Server not configured' }, { status: 500 });
  }

  if (typeof password !== 'string' || password !== adminPw) {
    // TODO: add rate-limiting (Upstash / Edge KV / Supabase) to mitigate brute force
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  const token = await signAdminToken();

  const res = NextResponse.json({ ok: true });
  res.headers.append(
    'Set-Cookie',
    `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE}; Secure`
  );
  return res;
}
