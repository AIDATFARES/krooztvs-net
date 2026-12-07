/** Marketing blocks. Every claim in this file must stay true for Krooz TV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Domestic leagues, European club cups and international tournaments, with every fixture shown in the guide before kick-off.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'US sports networks', text: 'NFL, NBA, MLB and NHL on national sports channels, plus event channels opened for single games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Race weekends, practice sessions, boxing and MMA cards are filed in groups of their own, so they are easy to find on busy nights.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library across the decades', text: 'New releases, old favourites and genre shelves among 200,000+ titles, each with artwork, a score and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series by season and episode', text: 'Shows are sorted by season and episode, so you can begin at the pilot or pick up where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A section just for 4K', text: 'Ultra HD channels and titles sit in their own groups, with Full HD versions close by for slower lines and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international bulletins running day and night, from the morning round-up to live breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their regional stations, grouped by city and showing what is on now and next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and lifestyle', text: 'Nature, travel, cooking, reality and music channels for the evenings when no match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids’ channels have their own group, and most players let you keep it apart from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole family', text: 'Animated features and all-ages movies in the library, ready for weekend afternoons.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other regions', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for a household that speaks two languages.' },
];

export const steps = [
  { n: 1, title: 'Choose a length and a screen count', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/). Prefer to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send your order on WhatsApp', text: `Your choice becomes a ready-written message. Once payment is agreed, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Enter the login and start watching', text: 'Follow the [guide for your device](/installation/), type the details and the channel list loads. If you get stuck, a person is online.', href: '/installation/', cta: 'Browse setup guides' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'netflix-4k', cat: 'vod', tag: 'Series', image: S('kz-series-netflix-4k'), title: 'A 4K series section full of poster art', text: 'The series area, with a long category list on the left and rows of posters on the right, each marked with a year and a score.' },
  { id: 'football-live', cat: 'sport', tag: 'American football', image: S('kz-football-live'), title: 'A college football game on a live channel', text: 'A game at the line of scrimmage in the preview window, with the sports channels stacked down the left.' },
  { id: 'anime', cat: 'vod', tag: 'Series', image: S('kz-series-anime'), title: 'Anime shelves in the on-demand library', text: 'A wall of anime posters opened from the series list, sorted by the date each title was added.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('kz-nba-package'), title: 'A basketball package with one channel per game', text: 'Event channels for single basketball games, listed beside a full-screen end-of-game card.' },
  { id: 'news-general', cat: 'live', tag: 'News', image: S('kz-news-general'), title: 'A national news channel with its ticker', text: 'A news bulletin playing, with the day’s news channels listed beside it and a programme line under each.' },
  { id: 'disney-series', cat: 'vod', tag: 'Series', image: S('kz-series-disney'), title: 'Family and drama series by streaming brand', text: 'A grid of series posters opened from a category named after a streaming brand, with years and scores underneath.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('kz-mlb-package'), title: 'Baseball with a channel for each game', text: 'A batter in mid-swing in the preview, while the baseball package lists every fixture by its teams.' },
  { id: 'world-news', cat: 'live', tag: 'News', image: S('kz-news-world'), title: 'International news over live aerial footage', text: 'A world-news group with a live report in the preview and a ticker across the bottom of the picture.' },
  { id: 'hbo-drama', cat: 'vod', tag: 'Drama', image: S('kz-hbo-drama'), title: 'A premium drama channel in the player', text: 'A dark period scene filling the preview, with the long list of drama channels beside it.' },
  { id: 'sports-studio', cat: 'sport', tag: 'Sports TV', image: S('kz-sports-studio'), title: 'Numbered sports channels with a studio show', text: 'A sports package listed channel by channel while a studio discussion plays in the preview.' },
  { id: 'ucl-night', cat: 'sport', tag: 'Football', image: S('kz-ucl-night'), title: 'Football replays grouped by competition', text: 'A replay channel for European club football, with earlier matches listed down the side.' },
  { id: 'f1-paddock', cat: 'sport', tag: 'Motorsport', image: S('kz-f1-paddock'), title: 'Motorsport channels and a paddock interview', text: 'A race-weekend group with channels in several languages, here showing two people talking in the paddock.' },
  { id: 'morning-show', cat: 'live', tag: 'Networks', image: S('kz-morning-show'), title: 'A network morning show with the guide below', text: 'A morning programme in the preview, with the programme guide timeline along the bottom of the screen.' },
  { id: 'ucl-replay', cat: 'sport', tag: 'Football', image: S('kz-ucl-replay'), title: 'Another Champions League replay', text: 'A player in a white shirt in the preview, with the replay channels for the competition at the side.' },
  { id: 'hockey-night', cat: 'sport', tag: 'Ice hockey', image: S('kz-hockey-night'), title: 'Live ice hockey with the guide underneath', text: 'An ice hockey game in the preview window, with the day’s schedule laid out in a timeline below.' },
  { id: 'craft-shop', cat: 'live', tag: 'Local TV', image: S('kz-craft-shop'), title: 'A local station feature on a network channel', text: 'A regional segment filmed inside a shop, with city-by-city network channels listed on the left.' },
  { id: 'news-network', cat: 'live', tag: 'News', image: S('kz-news-network'), title: 'Local news networks, city by city', text: 'A group of news channels, each with its current show and a progress bar, beside an advert in the preview.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'stream quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: 'Crisp 4K pictures', text: 'Many channels and titles play in 4K Ultra HD, the rest in Full HD. What you see also depends on the source, your device and [your connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that fills itself', text: 'The [EPG](/support/troubleshooting/#empty-guide) loads inside supported players, so tonight’s programmes are one scroll away instead of endless channel flipping.' },
  { icon: 'devices', title: 'Plays on screens you own', text: 'Install a player on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: `Xtream Codes, an M3U link or a MAG portal. The [login types answer](${LOGIN}) shows which one your app prefers.` },
  { icon: 'grid', title: 'A tidy channel list', text: 'Sport, news, films, kids’ and international TV are sorted by type and country, so the [channel line-up](/channels/) is quick to scan.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'You choose how many devices play together. Install the player anywhere you like; the [screens in your plan](/pricing/) set what streams at once.' },
  { icon: 'chat', title: 'People, not a ticket queue', text: 'Message the [support team](/support/) on WhatsApp at any hour. A person looks at your setup and replies with a fix.' },
  { icon: 'gift', title: 'Free trial on request', text: 'Ask for a [free trial](/free-trial/) and check the picture on your own TV and line before you spend anything.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Test before you pay', text: 'A [free trial](/free-trial/) puts Krooz TV on your own screen first.' },
  { icon: 'plans', title: 'Honest totals', text: '[Every plan](/pricing/) shows its full price, length and screens. No contract, no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from around the world.' },
];
