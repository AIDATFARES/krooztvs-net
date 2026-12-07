import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Krooz TV | About Us: The IPTV Service Behind KroozTV';
const description =
  'Krooz TV (KroozTV, Krooz IPTV): the best IPTV subscription for the USA, Canada and Europe, with 50,000+ channels, 200,000+ VOD movies and series, a free trial and 24/7 support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are published for anyone to read before deciding.' },
  { icon: 'devices', title: 'No new equipment', text: 'Krooz TV works on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) deals with a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Real people reply', text: 'Your message reaches a team member who looks at your actual setup. Start from the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Krooz TV, the IPTV subscription"
        lead="Krooz TV (people also type KroozTV or Krooz IPTV) is a [4K IPTV subscription](/features/) for viewers who want live TV, sport and movies on their own schedule, without a cable contract, a dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/kz-series-anime.webp" alt="Krooz TV player showing an anime series section with posters, scores and release years" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Krooz TV delivers live channels and a VOD library over your internet connection, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up shows up, sorted by genre and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Hardly any home shares one screen today. A match fills the living room while a drama runs on a tablet and the news plays on a phone. Krooz TV is designed for that: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Krooz TV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="How the Krooz TV team works" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Made for the USA, Canada and Europe</h2>
            <p>
              Krooz TV is aimed at viewers in the USA, Canada and Europe, with national and local channels from those regions beside packages from the rest of the world. Want something specific? See the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>If you want to resell</h2>
            <p>
              Independent sellers can offer Krooz TV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packages.
            </p>
            <h2>If you own content</h2>
            <p>
              Krooz TV publishes a <Link href="/dmca/">copyright policy</Link> and acts on valid notices from rights holders.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/kz-news-world.webp" alt="Krooz TV player with a news channel group and a live report playing in the preview" width={1920} height={950} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Questions before you buy?" text="Message us on WhatsApp, or check the [FAQ](/faq/) where many answers already wait." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
