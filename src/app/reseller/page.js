import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Krooz TV | IPTV Reseller Panel and Credit Packages from $399';
const description =
  'Krooz TV reseller panel: credit packs from $399, your own client panel and your own prices. Resell the best IPTV subscription, 50,000+ channels and 200,000+ VOD in 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Open client lines', text: 'Add a client in a few clicks, set the length and screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend live lines before they run out so clients never lose a channel.' },
  { icon: 'doc', title: 'All three logins', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, depending on the client’s device.' },
  { icon: 'coins', title: 'A balance you can see', text: 'Check your remaining credits and what a new line costs before you create it.' },
  { icon: 'gift', title: 'Trial lines', text: 'Let prospects try the service before they pay, as Krooz TV does for its own viewers.' },
  { icon: 'chat', title: 'A team behind you', text: 'Message Krooz TV on WhatsApp 24/7 about anything the panel cannot handle.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'See the panel at work and ask your questions before you spend anything.' },
  { title: 'Choose a package', text: 'Select a credit package above and send the request on WhatsApp.' },
  { title: 'Get your panel login', text: 'We confirm the payment and send your reseller login.' },
  { title: 'Create your first line', text: 'Open a client line, share the login and point the client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Become a Krooz TV reseller"
        lead="As a Krooz TV reseller you receive a personal panel and a credit balance. You open client lines, renew them and set your own prices. Your clients enjoy the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packages <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits become client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits come off your balance when you create or renew a line, so you know your cost before every sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditTable.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label} line</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => (
                    <li key={n}><Icon name="check" /> <span>{n} screen{n > 1 ? 's' : ''}: <strong>{r.months * n} credits</strong></span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packages" title="Choose your first credit package" id="packs-title">
            Each package is confirmed and paid for in the WhatsApp chat. Every credit pays for one month of one client connection.
          </SectionHead>
          <PackPicker />
          <ul className="pack-cards" aria-label="All credit packages">
            {packs.map((p) => (
              <li key={p.credits} className="card pack-card">
                <h3>{p.credits} credits</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} per credit</p>
                <a className="btn btn--secondary btn--block" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Buy on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Work out your margin" id="calc-title">
            Enter the number of single-screen clients you expect and the monthly price you plan to charge. The results update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the reseller panel offers" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From demo to first client in four steps" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">help centre</Link> for free. If you only want it for your own home, the <Link href="/pricing/">standard plans</Link> suit you better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="What resellers ask" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start selling Krooz TV today"
        text="Ask for a demo or order your first credit package on WhatsApp. We reply day and night."
        primary={{ href: '#packs', label: 'Choose a credit package' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the reseller team"
      />
    </>
  );
}
