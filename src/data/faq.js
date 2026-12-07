export const faqCategories = [
  {
    id: 'basics',
    title: 'About Krooz TV',
    items: [
      { q: 'What is Krooz TV?', a: 'Krooz TV is an IPTV subscription: live television, movies and series delivered over your own internet line. You do not need a satellite dish, an aerial or a cable box. You put a free player app on a TV, a stick, a phone or a computer, enter the login we send you and start watching. Every common device has its own [setup guide](/installation/).' },
      { q: 'Is it Krooz TV, KroozTV or Krooz IPTV?', a: 'All three spellings point to this service. People type Krooz TV, KroozTV, Krooz IPTV and sometimes KroozTVs into a search bar, and they all end up on this website. We write Krooz TV in titles and text so the name stays the same everywhere.' },
      { q: 'Is Krooz TV the best IPTV subscription for me?', a: 'That depends on what you watch, so the honest way to find out is to test it. Every plan gives you 50,000+ live channels and 200,000+ VOD movies and series in 4K and Full HD, and you can [ask for a free trial](/free-trial/) to see the line-up on your own TV before paying.' },
      { q: 'What do I get with every plan?', a: 'All plans include the full channel line-up, the on-demand library, 4K and Full HD streams, an electronic TV guide, Xtream Codes, M3U or MAG portal logins and WhatsApp support at any hour. The only differences are the length and the number of screens. The [channels page](/channels/) shows the line-up as it appears in the player.' },
      { q: 'Which countries is the service for?', a: 'It is built for viewers in the USA, Canada and Europe, and the line-up also includes channels from many other regions. If you live elsewhere, [write to us first](/contact/) and we will tell you plainly what to expect.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans, prices and screens',
    items: [
      { q: 'How long can I subscribe for?', a: 'You can choose 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) shows each total with its price per month, so you can compare lengths quickly.' },
      { q: 'What is a screen?', a: 'A screen is one device playing at the same moment. Install the player on as many devices as you want. The plan only limits how many of them stream together.' },
      { q: 'Do two screens cost less than two single plans?', a: 'Yes, two screens cost 10% less than buying two single-screen plans of the same length, which suits couples and families who watch in different rooms.' },
      { q: 'Can I add a screen later or renew?', a: 'In most cases yes. [Message the team](/contact/) with the plan you have now and they explain how to add a screen or extend the plan.' },
      { q: 'Will my subscription renew by itself?', a: 'No. This website keeps no card details, so nothing is charged automatically. You renew only when you choose to, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work with Krooz TV?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app should I install?', a: 'It depends on the device. When you order we suggest an app that runs well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each kind of app asks for.' },
      { q: 'Does it work outside my home?', a: 'Yes. The login works on any internet connection, as long as you stay within the number of screens in your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Login and setup',
    items: [
      { q: 'How will I receive my login?', a: 'After the order is confirmed, an Xtream Codes login, an M3U link or a MAG portal address arrives in the same WhatsApp chat. The [login types answer](/support/getting-started/#login-types) explains the difference.' },
      { q: 'Is the setup complicated?', a: 'It takes a few minutes: install a player, type the details, wait for the first load. Follow the [guide for your device](/installation/), or ask us to talk you through it.' },
      { q: 'Is the TV guide included?', a: 'Yes, the EPG is part of every plan and shows what is on now and next in players that support it. If it stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) solves most cases.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose your plan on the pricing page or in the [order form](/order/). The team replies on WhatsApp with the payment steps and activates your line there. Nothing is paid on this website.' },
      { q: 'What if I cannot get it to work?', a: 'If a technical fault stops you from watching and support cannot solve it, you can ask for a refund within 5 days of purchase. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Plan for about 10 Mbps per Full HD screen and 25 Mbps or more per 4K screen. A cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) explains every check, step by step.' },
      { q: 'One channel will not play. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour, every day. Messages on WhatsApp about setup, playback or your account are answered around the clock.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[2],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the free trial really free?', a: 'Yes. No fee, and no card is asked for. You pay only if you later pick a [plan](/pricing/).' },
  { q: 'What can I test?', a: 'The same line-up as a paid plan: live channels, the on-demand library, the TV guide and the 4K picture, on your own TV and your own connection.' },
  { q: 'How long does the trial run?', a: 'The team states the exact length in the WhatsApp chat when it sends your test access. It is meant to be long enough to check your channels and your line.' },
  { q: 'What should I try first?', a: 'Open the channels you watch most, play a 4K title, check the TV guide and use the app on the device you will really use. If something stutters, the [buffering guide](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I request it?', a: 'Fill in the short form on this page. It opens WhatsApp with your answers already typed and you only press send.' },
];

export const resellerFaq = [
  { q: 'What is a credit?', a: 'One credit pays for one month of one client connection. A 12-month single-screen line uses 12 credits, and a 3-month line on two screens uses 6.' },
  { q: 'Who decides the price my clients pay?', a: 'You do, according to your own market. The [profit calculator](/reseller/#calculator) gives a quick idea of your margin.' },
  { q: 'How do I get panel access?', a: 'Choose a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my clients?', a: 'You are their first contact. Krooz TV supports you around the clock on WhatsApp, and your clients can use the free public [setup guides](/installation/).' },
];
