import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Krooz TV | 50,000+ Live Channels in 4K and Full HD';
const description =
  'Krooz TV: the best IPTV subscription for sport, news, kids and world TV, with 50,000+ channels and 200,000+ VOD movies and series in 4K and Full HD, plus a full TV guide.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="Krooz TV channel list: 50,000+ live channels and 200,000+ VOD titles"
        lead="The Krooz TV (KroozTV) line-up is grouped by genre and by country, so live sport, news, children’s shows and world packages are never far away. Everything here belongs to every [plan](/pricing/), in 4K or Full HD, with the TV guide included."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface and 4K feeds" title="Seen through the player, not a brochure" id="gallery-title">
            Each picture is a capture from a player app signed in to the service: live games next to the channel list, news channels, films and the on-demand library. Choose a type to filter, then click a tile to see it full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery filters />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to watch these on your own TV?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or look up your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is arranged" title="How the channel line-up is organised" id="groups-title">
            Channel names and packages move around over time, so rather than print a list that goes stale, this page shows how everything is arranged. Looking for one channel in particular? [Ask us](/contact/) or check it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/sections/kz-iptv-screen.webp" alt="A TV showing an IPTV home screen with Movies, Sport, News and TV Shows tiles and a 4K label" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture and guide" title="What you will see on the screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles come in 4K, the rest in Full HD. Your connection and your device set the ceiling, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A TV guide that works.</strong> Now and next for each channel in players that support EPG. If it stays empty, the <Link href="/support/troubleshooting/#empty-guide">guide fix</Link> helps.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to check and support is on WhatsApp.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Wondering if your channel is included?"
        text="Ask us before you buy, or look for it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See Krooz TV plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
