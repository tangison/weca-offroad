import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Shipping & Collection',
  description: `Swakopmund workshop collection, Walvis Bay dispatch, Windhoek overnight courier, and remote Namibia delivery terms for ${siteConfig.business.name}.`,
  robots: { index: false, follow: false },
  alternates: {
    canonical: '/legal/shipping',
  },
};

const lastUpdated = '20 December 2026';

export default function ShippingPolicyPage() {
  return (
    <article className="prose prose-invert max-w-none">
      <header className="mb-10 not-prose">
        <p className="text-xs font-accent uppercase tracking-wider text-[#E67E22] mb-2">
          Shipping &amp; Collection
        </p>
        <h1 className="font-heading text-4xl md:text-5xl text-[#F5F5F5] mb-2">
          Shipping &amp; Collection Policy
        </h1>
        <p className="text-muted-foreground text-sm">Last updated: {lastUpdated}</p>
      </header>

      <div className="space-y-8 text-[#F5F5F5] font-body">
        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">1. Swakopmund workshop collection</h2>
          <p className="text-muted-foreground leading-relaxed">
            In-stock gear can be collected directly from our showroom and workshop at <strong className="text-[#F5F5F5]">{siteConfig.location.addressFull}</strong> during business hours: Mon–Fri {siteConfig.hours.weekdays}, Saturday {siteConfig.hours.saturday} (closed Sundays and Namibian public holidays). Collection is free of charge; please wait for quote/payment confirmation before travelling.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">2. Coastal &amp; nationwide courier dispatch</h2>
          <div className="overflow-x-auto not-prose">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#2A2A2A] text-xs font-accent uppercase tracking-wider text-[#E67E22]">
                  <th className="py-3 pr-4">Destination</th>
                  <th className="py-3 pr-4">Typical Lead Time</th>
                  <th className="py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1F1F] text-muted-foreground">
                <tr>
                  <td className="py-3 pr-4 text-[#F5F5F5] font-medium">Swakopmund</td>
                  <td className="py-3 pr-4">Same day</td>
                  <td className="py-3">Workshop collection or local drop-off</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#F5F5F5] font-medium">Walvis Bay</td>
                  <td className="py-3 pr-4">Same / next business day</td>
                  <td className="py-3">Coastal courier run (35 min from workshop)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#F5F5F5] font-medium">Windhoek &amp; Okahandja</td>
                  <td className="py-3 pr-4">1–2 business days</td>
                  <td className="py-3">Overnight freight hub; depot or door delivery</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#F5F5F5] font-medium">Regional towns &amp; farms</td>
                  <td className="py-3 pr-4">2–5 business days</td>
                  <td className="py-3">Quoted by volumetric weight &amp; courier route</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Delivery costs depend on weight, dimensions (bumpers, racks, rooftop tents, trailers, and solar panels are freight-quoted), and destination. Exact shipping costs are confirmed on your written POA quotation before payment.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">3. Oversized items &amp; trailers</h2>
          <p className="text-muted-foreground leading-relaxed">
            Steel bumpers, roof racks, drawer systems, rooftop tents, and Moremi camping trailers require palletized road freight or direct workshop pickup/fitment. We can arrange collection directly at our Swakopmund bay so you can drive out fully fitted.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">4. Inspection &amp; transit damage</h2>
          <p className="text-muted-foreground leading-relaxed">
            Please inspect parcels on arrival before signing the courier waybill. If packaging is torn or hardware is damaged in transit, note the damage directly on the waybill and send photos to{' '}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-[#E67E22] hover:underline">
              {siteConfig.contact.email}
            </a>{' '}
            or WhatsApp{' '}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E67E22] hover:underline"
            >
              {siteConfig.contact.phone[0]}
            </a>{' '}
            within <strong className="text-[#F5F5F5]">24 hours</strong> so we can lodge a carrier claim immediately.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">5. Related policies</h2>
          <p className="text-muted-foreground leading-relaxed">
            Read our <Link href="/legal/returns" className="text-[#E67E22] hover:underline">Returns &amp; Warranties</Link> and <Link href="/legal/terms" className="text-[#E67E22] hover:underline">Terms of Service</Link> for full order and fitment conditions.
          </p>
        </section>
      </div>
    </article>
  );
}
