import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Krooz TV | Free IPTV Trial: Test 4K Channels on Your TV';
const description =
  'Krooz TV free trial of the best IPTV subscription: test 50,000+ channels and 200,000+ VOD movies and series in 4K on your own TV before you pay. No card, just ask on WhatsApp.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in the short form', text: 'Give us your device, your player app and the channels you care about. One minute is enough.' },
  { icon: 'whatsapp', title: 'Send it in WhatsApp', text: 'The form opens WhatsApp with everything typed. You only tap send.' },
  { icon: 'play', title: 'Watch first, decide later', text: 'Trial access comes back in the chat and you judge the picture on your own screen and line.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Get a free Krooz TV IPTV trial"
        lead="The only test that matters is the one at home: your television, your internet line and the channels you really watch. Krooz TV (KroozTV) offers a free trial on request, with no card and no obligation. Choose a [plan](/pricing/) afterwards only if the service convinces you."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">Three steps to your trial</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Get ready: read the <Link href="/blog/best-iptv-subscription/">buyer’s checklist</Link> and the <Link href="/installation/">setup guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial FAQ</span>
            <h2 id="tfaq-title">What people ask about the trial</h2>
            <p>Still curious? <Link href="/contact/">Talk to the team</Link> at any hour.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
