import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Krooz TV | IPTV Features: 4K, TV Guide, VOD and 3 Screens';
const description =
  'Krooz TV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD movies and series in 4K and Full HD, TV guide, Xtream, M3U and MAG logins, 1 to 3 screens.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV that reads like a printed listing',
    text: 'Each channel lives in a genre or country group and shows its name with the programme on air. Move between sport, news and entertainment with the remote, and pin the ones you love at the top.',
    points: ['50,000+ live channels', 'Now and next for every channel in the TV guide', 'Favourites and recently watched lists in most players'],
    image: '/images/player/kz-sports-studio.webp',
    alt: 'Krooz TV player with a numbered sports channel list and a studio programme playing in the preview',
    w: 1920,
    h: 950,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD movies and series, whenever you want them',
    text: 'Movies and series sit in sections of their own, with artwork and scores. Episodes follow season order, and most players restart from the minute you left.',
    points: ['Films and full series', 'Posters, scores and short summaries', 'Resume where you stopped in most apps'],
    image: '/images/player/kz-series-disney.webp',
    alt: 'Krooz TV series section with rows of series posters, each showing a year and a score',
    w: 1920,
    h: 951,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One account across the TV, the laptop and the phone',
    text: 'Install the player on every device at home. The plan sets how many play together, so a match, a drama and a cartoon can all run at once.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A step-by-step guide for each device'],
    image: '/images/sections/kz-screens-collage.webp',
    alt: 'Several screens floating around a television, each showing movies and channels from an IPTV service',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Krooz TV features: everything the IPTV subscription includes"
        lead="One Krooz TV subscription covers live channels, a VOD library, a TV guide and three ways to log in. Here is what each piece means in daily use, so you know exactly what you are paying for before you open the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight features in every Krooz TV plan" id="all-features-title">
            All of them come with every [plan](/pricing/), whatever the length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Xtream Codes, M3U or MAG: pick how you sign in" id="login-title">
            We send the login type that matches your device. The [login types answer](/support/getting-started/#login-types) explains each option.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads the channel groups, the TV guide and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can read, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Request a [free trial](/free-trial/), or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
