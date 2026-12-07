import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterMarquee from '@/components/PosterMarquee';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Krooz TV | Best IPTV Subscription: 50,000+ Channels in 4K';
const description =
  'Krooz TV (KroozTV): the best IPTV subscription and #1 IPTV service for the USA, Canada and Europe, with 50,000+ channels and 200,000+ VOD movies and series in 4K, free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), faqLd(homeFaq), serviceLd())} />

      {/* Hero (split): copy and buttons on the left, a real player capture on the right */}
      <section className="kz-hero" aria-labelledby="hero-title">
        <div className="container kz-hero__inner">
          <div className="kz-hero__copy">
            <p className="kz-hero__pill">
              <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The official Krooz TV website'}
            </p>
            <h1 id="hero-title">Krooz TV: the best IPTV subscription for the USA, Canada and Europe</h1>
            <p className="lead">
              Krooz TV (also typed KroozTV or Krooz IPTV) streams <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series in 4K and Full HD, with 99.9% server uptime. Install a free player on a <Link href="/devices/">TV, stick, phone or computer</Link>, follow the <Link href="/installation/">setup guide</Link> for your device and start watching.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                View IPTV plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Get a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="kz-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp</li>
              {lowestMonthly && <li><Icon name="plans" /> From {lowestMonthly} a month</li>}
            </ul>
          </div>

          <div className="kz-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/player/kz-football-live.webp"
                alt="Krooz TV IPTV player showing the sports channel list on the left and a live college football game in the preview"
                width={1920}
                height={951}
                sizes="(max-width: 960px) 100vw, 620px"
                priority
                unoptimized
              />
              <span className="kz-hero__badge kz-hero__badge--a">50,000+ channels</span>
              {lowestMonthly && <span className="kz-hero__badge kz-hero__badge--b">From {lowestMonthly}/mo</span>}
            </div>
            <p className="kz-hero__caption">A real capture from the player: sports channels and a live game.</p>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="Krooz TV IPTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title" center>
            No dish, no engineer and no rented box: all you need is a [supported device](/devices/) and your home internet.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Krooz TV plans: choose the screens, then the length" id="plans-title" center>
            Every plan opens the whole [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the TV guide and [support at any hour](/support/). The longer you subscribe, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface and 4K feeds" title="Peek inside the player before you subscribe" id="gallery-title">
            These are untouched captures from a player app: live sport, news, movies and whole series, all included in one [Krooz TV plan](/pricing/). The [channels page](/channels/) shows how the line-up is grouped. Click a capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to see them on your own TV?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, look up your <Link href="/devices/">device</Link>, or ask whether a channel you follow is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Line-up */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="200,000+ VOD titles and live TV, neatly sorted" id="cats-title">
            Sport, movies, news, kids’ shows and international TV each have their own section, so tonight’s match or the next episode is only a few taps away.
          </SectionHead>
          <PosterMarquee />
          <CategoryExplorer />
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One account, every room</span>
              <h2 id="home-title">Pick the number of screens your household needs</h2>
              <p className="lead">
                With two or three screens, a match can play in the lounge while a series runs in the bedroom and a cartoon plays on a tablet, all under one Krooz TV login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two separate single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the player on as many devices as you want; the screen count is how many play together</span></li>
                <li><Icon name="check" /> <span>Not sure how many you need? The <Link href="/blog/best-iptv-subscription/">buyer’s checklist</Link> explains how to count</span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/sections/kz-screens-collage.webp"
                alt="Several screens floating around a television, each showing movies and live channels from an IPTV service"
                width={1200}
                height={800}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="IPTV on the screens you already own" id="devices-title">
            Krooz TV works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and every one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">See all devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Reseller program</span>
              <h2 id="resell-title">Start your own IPTV business with Krooz TV</h2>
              <p className="lead">
                Buy credits in bulk, open client lines from your own panel and set your own retail prices. One credit pays for one month of one client connection, and packages begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Explore the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> to open, renew and monitor client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packages</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the Krooz TV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before they subscribe" id="faq-title">
              Quick answers to the common questions. The [full FAQ](/faq/) and the [help centre](/support/) go into more detail.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two practical IPTV guides in plain English" id="blog-title">
            In-depth reading from the Krooz TV team, both on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Try Krooz TV on your own screen"
        text="Pick a plan today, or [request a free trial](/free-trial/) and judge the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View Krooz TV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
