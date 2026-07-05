import { SignJWT, jwtVerify } from 'jose';

export const COOKIE_NAME = 'sufy_admin_token';
export const COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

function getSecret() {
  const secret = process.env.ADMIN_COOKIE_SECRET;
  if (!secret) throw new Error('ADMIN_COOKIE_SECRET is not set');
  return new TextEncoder().encode(secret);
}

export async function signAdminToken() {
  return await new SignJWT({ admin: true })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${COOKIE_MAX_AGE}s`)
    .sign(getSecret());
}

export async function verifyAdminToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return Boolean((payload as any)?.admin === true);
  } catch (err) {
    return false;
  }
}
