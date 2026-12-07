/**
 * Krooz TV help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'First steps',
    seoTitle: 'Krooz TV | Setup Help: Order, Login and Your First Channel',
    metaDescription: 'Krooz TV (KroozTV) setup help: order on WhatsApp, get an Xtream, M3U or MAG login, pick a player and open 50,000+ channels and 200,000+ VOD titles in 4K. Free trial on request.',
    intro: 'Everything you need on day one: how to order, which login you will get, what kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How to place an order',
        body: [
          'Pick a length and a screen count on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already typed, so all that is left is to press send.',
          'A member of the Krooz TV team replies in the same chat, confirms the total and the payment steps, then switches your line on. No payment is ever taken on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login do I get?',
        body: [
          'An **Xtream Codes** login has three parts: a server address, a username and a password. Most current players like it best, because it brings the channel groups, the TV guide, films and series in one go.',
          'An **M3U link** is one web address that holds the whole playlist. It suits VLC, older apps and some Smart TV players. A **MAG portal** is an address typed into the settings of a MAG box, which is recognised by its MAC address.',
          'Tell us which device you use and we send the login that fits it. Each [device guide](/installation/) shows where it goes.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Krooz TV plays inside player apps made by other developers. Which one is best depends on your hardware, so the team names a player that currently works well on your model.',
          'Once it is installed, follow the [guide for your device](/installation/). You can put the player on as many devices as you like. Your plan decides how many of them stream at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the details exactly as we sent them. Usernames and passwords are case-sensitive, and a space at the end causes an error. The first load fetches the channel list and the guide, so give it a minute or two.',
          'When it has finished, mark the channels you watch most as favourites so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Asking for the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels you want to check. It opens WhatsApp with the answers ready to send.',
          'The test access arrives in that chat. You pay nothing, and you choose a plan only if you like what you see. The [buyer’s guide](/blog/best-iptv-subscription/) lists what is worth testing during a trial.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Fixing problems',
    seoTitle: 'Krooz TV | Troubleshooting: Buffering, Login and TV Guide Fixes',
    metaDescription: 'Krooz TV troubleshooting for the best IPTV experience: fix buffering, a refused login, an empty TV guide, a dead channel or an app that closes. 24/7 WhatsApp help.',
    intro: 'Quick fixes for the things we hear about most often. If none of them works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. While you test, pause downloads, console updates and other streams in the house.',
          'Check the screen limit of your plan too: a phone or a second TV still playing in another room counts as a screen. The [buffering guide](/blog/fix-iptv-buffering/) walks through every test in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app will not accept my login',
        body: [
          'Type the details by hand instead of pasting them. Look for capital letters, zero against the letter O, and a missing http:// or port number in the server address.',
          'Still failing? Send a photo of the screen to the [team](/contact/). We check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate data feed that lists what is on now and next. It often appears a few minutes after the first sign-in. Look for Refresh EPG or Update guide in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would help, and make sure the clock and time zone on the device are correct.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel does not play',
        body: [
          'Open two or three other channels. If they play, the fault is limited to that one, so send us its exact name and the group it belongs to.',
          'If nothing plays, restart the player and the router and run through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the most common cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'Krooz TV | Billing Help: Renewals, Extra Screens and Refunds',
    metaDescription: 'Krooz TV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, with no automatic renewal.',
    intro: 'Renewing, adding screens, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'A plan never renews on its own, because this website stores no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault prevents you from watching and support cannot fix it within 5 days of purchase, you may request a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or pass it to people outside your home: shared lines can be suspended, and extra viewers take up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
