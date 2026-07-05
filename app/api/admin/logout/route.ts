import { NextResponse } from 'next/server';
import { COOKIE_NAME } from '../../../../lib/auth';

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.headers.append(
    'Set-Cookie',
    `${COOKIE_NAME}=deleted; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure`
  );
  return res;
}
