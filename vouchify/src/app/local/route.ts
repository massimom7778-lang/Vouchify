import { NextResponse } from 'next/server';
import { coreProduct } from '@/data/products';
import { siteOrigin } from '@/lib/stripe';
import { HAND_DELIVERY_COOKIE, HAND_DELIVERY_SECONDS } from '@/lib/hand-delivery';

export const dynamic = 'force-dynamic';

/** Opens the shop with hand delivery switched on for the next two hours. */
export function GET() {
  const response = NextResponse.redirect(`${siteOrigin()}/products/${coreProduct.slug}`, {
    status: 302,
  });
  response.cookies.set(HAND_DELIVERY_COOKIE, '1', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: HAND_DELIVERY_SECONDS,
  });
  response.headers.set('Cache-Control', 'no-store');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}
