import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { ButtonLink, Eyebrow, Grid, Section } from '@/components/ui';
import { coreProduct, standTiers } from '@/data/products';
import { site } from '@/data/site';
import { formatMoney } from '@/lib/format';

const path = '/guides/google-review-stand-canada';
const title = 'Google review stands in Canada: cost and what to check';
const description =
  'What an NFC Google review stand is, what one costs in Canadian dollars, whether you need a subscription, and seven things to check before you buy.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'article', title, description, url: path },
};

const one = standTiers.find((t) => t.qty === 1)!;
const three = standTiers.find((t) => t.qty === 3)!;

/** Rendered on the page and fed to the FAQPage schema, so the two always match. */
const questions = [
  {
    q: 'What is a Google review stand?',
    a: 'It is a small sign for a shop counter with an NFC chip inside. A customer holds their phone against it and the shop’s Google review page opens, with no app and no searching. Most also carry a printed QR code for phones that cannot tap.',
  },
  {
    q: 'How much does a Google review stand cost in Canada?',
    a: `Vouchify stands are ${formatMoney(one.priceCents)} for one or ${formatMoney(three.priceCents)} for three, which is ${formatMoney(Math.round(three.priceCents / 3))} each. Shipping is $9, or free on orders over $75. Prices are in Canadian dollars. Other sellers charge both more and less, so compare the total with shipping included.`,
  },
  {
    q: 'Do I need a monthly subscription?',
    a: 'No. The stand itself only has to open a link, so it does not need a paid plan to work. Some companies sell review software alongside the hardware. Vouchify is a one-time purchase, and link changes and tap counts are included.',
  },
  {
    q: 'Does it work on iPhone and Android?',
    a: 'Yes. iPhone XS and newer read the tap automatically, and so do most Android phones sold since about 2015. Older phones and models without NFC can scan the QR code instead.',
  },
  {
    q: 'Is a review stand allowed under Google’s rules?',
    a: 'Asking customers for a review is allowed. Offering a discount or gift for one is not, and neither is asking only the customers you expect to be happy. Put the stand where every customer can see it and offer nothing in return.',
  },
];

const checks = [
  ['The total price', 'Add shipping before comparing. A cheaper stand with expensive shipping may not be cheaper.'],
  ['One-time or monthly', 'Ask whether anything stops working if you stop paying.'],
  ['Whether it arrives set up', 'Some stands come blank and you program them yourself. Others are programmed to your link before they ship.'],
  ['Whether you can change the link', 'If you move, rebrand or open a second shop, you do not want to buy a new stand.'],
  ['A QR code as well as a tap', 'Some customers will have a phone that cannot tap, or NFC switched off.'],
  ['Returns and replacements', 'Look for a clear return window, and ask what happens if a chip fails.'],
  ['Where it ships from', 'Ordering within Canada avoids currency conversion and import charges.'],
] as const;

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map((x) => ({
    '@type': 'Question',
    name: x.q,
    acceptedAnswer: { '@type': 'Answer', text: x.a },
  })),
};

export default function GuidePage() {
  return (
    <main id="main">
      <JsonLd data={schema} />

      <Section rhythm="tight" className="pt-10 md:pt-16">
        <Grid className="gap-y-8">
          <div className="col-span-4 md:col-span-8">
            <Eyebrow>Buying guide</Eyebrow>
            <h1 className="mt-4 text-2xl md:text-3xl lg:text-4xl">
              Google review stands in Canada: what they cost and what to check
            </h1>
            <p className="mt-6 max-w-prose text-base text-warm-700">
              A Google review stand sits on your counter and opens your review page when a customer
              taps it with their phone. You should not need a subscription, and it should arrive
              ready to use. We make one, so read this as a seller’s guide, but the checklist applies
              to any stand you are comparing.
            </p>
          </div>
        </Grid>
      </Section>

      <Section bordered rhythm="tight">
        <Grid className="gap-y-6">
          <div className="col-span-4 md:col-span-3">
            <h2 className="text-xl">Seven things to check before you buy</h2>
          </div>
          <ol className="col-span-4 md:col-span-8 md:col-start-5">
            {checks.map(([name, detail], i) => (
              <li key={name} className="flex gap-5 border-b border-warm-300 py-5 first:border-t">
                <span
                  data-numeric
                  className="font-display text-xl font-bold leading-none text-gold-deep"
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-bold tracking-tight">{name}</span>
                  <span className="mt-1 block text-base text-warm-700">{detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </Grid>
      </Section>

      <Section tone="warm" rhythm="tight">
        <Grid className="gap-y-6">
          <div className="col-span-4 md:col-span-3">
            <h2 className="text-xl">What Vouchify charges</h2>
            <p className="mt-2 text-sm text-warm-600">
              Canadian dollars, paid once. Shipping is $9, or free over $75.
            </p>
          </div>
          <div className="col-span-4 md:col-span-8 md:col-start-5">
            <table className="w-full text-left text-base">
              <thead>
                <tr className="border-b border-warm-300 text-sm text-warm-600">
                  <th scope="col" className="py-3 font-semibold">Stands</th>
                  <th scope="col" className="py-3 font-semibold">Price</th>
                  <th scope="col" className="py-3 font-semibold">Each</th>
                </tr>
              </thead>
              <tbody>
                {standTiers.map((t) => (
                  <tr key={t.id} className="border-b border-warm-300">
                    <td className="py-3">{t.qty}</td>
                    <td className="py-3 font-semibold">{formatMoney(t.priceCents)}</td>
                    <td className="py-3">{formatMoney(Math.round(t.priceCents / t.qty))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ButtonLink href={`/products/${coreProduct.slug}`} className="mt-8">
              See the stand
            </ButtonLink>
          </div>
        </Grid>
      </Section>

      <Section bordered rhythm="tight">
        <Grid className="gap-y-6">
          <div className="col-span-4 md:col-span-3">
            <h2 className="text-xl">Common questions</h2>
          </div>
          <div className="col-span-4 md:col-span-8 md:col-start-5">
            {questions.map((x) => (
              <div key={x.q} className="border-b border-warm-300 py-6 first:border-t">
                <h3 className="text-lg">{x.q}</h3>
                <p className="mt-2 max-w-prose text-base text-warm-700">{x.a}</p>
              </div>
            ))}
            <p className="mt-6 text-sm text-warm-600">
              {site.name} is not affiliated with or endorsed by Google LLC.
            </p>
          </div>
        </Grid>
      </Section>
    </main>
  );
}
