import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { CartContents } from './CartContents';
import { Eyebrow, Section } from '@/components/ui';
import { HAND_DELIVERY_COOKIE } from '@/lib/hand-delivery';

export const metadata: Metadata = {
  title: 'Cart',
  robots: { index: false, follow: true },
};

export default async function CartPage() {
  const handDelivery = (await cookies()).get(HAND_DELIVERY_COOKIE)?.value === '1';
  return (
    <main id="main">
      <Section rhythm="tight" className="pt-10 md:pt-16">
        <Eyebrow>Cart</Eyebrow>
        <h1 className="mt-4 text-2xl md:text-3xl">Your order</h1>
        <div className="mt-10">
          <CartContents handDelivery={handDelivery} />
        </div>
      </Section>
    </main>
  );
}
