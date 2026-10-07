import { SignJWT, jwtVerify } from 'jose';

const secretKey = process.env.JWT_SECRET || 'fallback-super-secret-key-veda-garden';
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(key);
}

export async function decrypt(input) {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    
    // Protect against malformed session ids from previous bug
    if (!payload || !payload.id || typeof payload.id !== 'string') {
      return null;
    }
    
    return payload;
  } catch (error) {
    return null;
  }
}

import { cookies } from 'next/headers';

export async function getSession() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('session')?.value;
  if (!sessionCookie) return null;
  const payload = await decrypt(sessionCookie);
  if (!payload || !payload.id || typeof payload.id !== 'string') return null;
  
  return {
    userId: payload.id,
    email: payload.email,
    name: payload.name
  };
}
