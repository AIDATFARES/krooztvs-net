import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Krooz TV | Best IPTV Subscription Plans from $35 in 4K';
const description =
  'Krooz TV: the best IPTV subscription from $35, with 50,000+ channels and 200,000+ VOD movies and series in 4K. 3, 6 and 12-month plans, 1 to 3 screens, free trial and 24/7 support.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Krooz TV IPTV plans and prices: 3, 6 or 12 months"
        lead="You pay once for a set number of months and nothing renews behind your back. Every card spells out what you get: 50,000+ [live channels](/channels/), 200,000+ VOD movies and series, 4K and Full HD, the TV guide, a free trial and support at any hour. First decide how many screens play together, then how long you want to subscribe."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plans" title="Compare the 3, 6 and 12-month plans" id="all-title" center>
            Flip the switch for one, two or three screens and the three cards update. Two screens cost 10% less than two separate single-screen plans, and the 12-month card works out cheapest per month.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="trial-title">
        <div className="container">
          <div className="trial-strip">
            <Icon name="gift" />
            <div>
              <h2 id="trial-title">Try the best IPTV subscription on your own TV first</h2>
              <p>Tell us which device you use and a few channels you follow, and a trial login comes back on WhatsApp. You judge the picture on your own screen and your own line before spending anything. If a fault ever stays unsolved after you subscribe, the <Link href="/refund-policy/">refund policy</Link> explains what happens.</p>
            </div>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 22 }}>
            Want to sell to clients of your own? The <Link href="/reseller/">reseller program</Link> works with credit packages from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Plans, screens and payment: your questions" id="pfaq-title">
            Looking for more? The [full FAQ](/faq/) also covers devices, setup and the Krooz TV name.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Unsure which plan suits your home?"
        text="Tell us who watches and how many screens run at once, and we will point to the right plan. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
