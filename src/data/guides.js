import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps stay player-neutral: the Krooz TV
 * team tells each customer which login type applies (Xtream Codes, M3U or MAG
 * portal) and which player currently behaves best on their hardware.
 */

const LOGIN = '/support/getting-started/#login-types';
const BUFFER = '/blog/fix-iptv-buffering/';

const loginStep = {
  title: 'Type in the login from your Krooz TV message',
  body: `Pick the [login type](${LOGIN}) that matches what we sent: Xtream Codes (server address, username, password) or an M3U link. Enter each field slowly. Logins are case-sensitive, and an extra space after the password is the most common reason a sign-in fails.`,
};

const firstLoadStep = {
  title: 'Let the list load, then save your favourites',
  body: 'The first sign-in downloads the whole channel list and the TV guide, which may take a minute or two. When it settles, open a group, play a channel and mark the ones you watch most as favourites so they rise to the top.',
};

const sharedRequirements = [
  'A live Krooz TV plan or trial, with the login sent to you on WhatsApp',
  'A stable internet line (on a TV, a network cable is steadier than Wi-Fi)',
  'Some free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The player refuses my login',
    a: 'Type the details by hand instead of pasting them. Check capital letters, and zero against the letter O, and make sure the server address starts with http:// and ends with its port number. Still stuck? Send a screenshot from the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: `Restart the device and the router, use a cable if you can and pause large downloads on the network. Check you are within the screen count of [your plan](/pricing/). The [buffering guide](${BUFFER}) lists every test.`,
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data can need a few minutes after the first sign-in. If it stays blank, choose Refresh EPG or Update guide in the player settings. The [empty guide fix](/support/troubleshooting/#empty-guide) has more detail.',
  },
];

const deviceGuides = {
  firestick: {
    intro: `A Fire TV Stick lets almost any HDMI television play Krooz TV. Install one player from the Amazon Appstore, enter your [login](${LOGIN}) once, and the channels are ready every time the TV wakes up.`,
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV television signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, go to Find and choose Search. You can also hold the microphone button on the remote and say the name of the player we recommended.' },
      { title: 'Install the player', body: 'On the app page select Get or Download and wait until the button changes to Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or closes by itself', a: 'Open Settings, Applications, Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart the stick from Settings, My Fire TV. A stick that is nearly full is the usual culprit, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro: 'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all get their players from Google Play. After you sign in, Krooz TV behaves like any built-in channel app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV open the Apps tab and use Search for apps. On older Android TV models launch the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player we named or the one mentioned on the [first steps page](/support/getting-started/), choose Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its start screen', a: 'Go to Settings, Apps, select the player and clear its cache and data. Restart from Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro: 'Samsung Smart TVs run Tizen and have an app store with several IPTV players. Some accept your Krooz TV login on the TV itself, while others show a device code that you activate on the player website. [LG owners](/installation/lg-tv/) follow nearly the same path.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, choose Apps and use the magnifier to search for the player we named.' },
      { title: 'Install and launch it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, open the player website on a phone or computer, enter the code and add your Krooz TV M3U link or Xtream details there. Other apps take the login directly on the TV. You can also send the code to the [team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues change by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into a free HDMI port as a quick workaround.' },
    ],
  },
  'lg-tv': {
    intro: 'LG televisions run webOS and the LG Content Store. Install a player there and Krooz TV plays on the set without an extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and start the LG Content Store. Some models call it Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, select Install and start it from the home bar once it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player website together with your Krooz TV playlist. Otherwise type your login straight on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: `Switch off TruMotion (motion smoothing) in the picture settings and use a network cable where you can. The [buffering guide](${BUFFER}) explains why a wired link is steadier.` },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Krooz TV plays inside an App Store player that you control with the Siri Remote, giving one of the neatest living-room setups. Other devices have their own page among the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen start the App Store and choose Search.' },
      { title: 'Download the player', body: 'Look for the player we named, select Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not start after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings, System, Restart. If that does not help, delete and reinstall the app and [tell us](/contact/) if the problem returns.' },
    ],
  },
  mag: {
    intro: `A MAG box needs no app. It loads Krooz TV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](${LOGIN}) for its settings.`,
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address printed on the label under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Copy the MAC address from the label and send it to Krooz TV [on WhatsApp](/contact/). We attach it to your plan and reply with a portal URL.' },
      { title: 'Go to the portal settings', body: 'On the box choose Settings, System settings, Servers, Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 Krooz TV, type the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Select Restart portal or unplug the box for ten seconds. The Krooz TV channel list loads while it starts up.' },
    ],
    troubleshooting: [
      { q: 'Start-up says authentication failed', a: `Compare the MAC address you sent with the label one character at a time, check the portal URL for typing mistakes and restart. The [login types answer](${LOGIN}) explains portals.` },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Krooz TV goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we recommended and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: `Open Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot of it, and the [buffering guide](${BUFFER}) shows how to keep usage down.` },
    ],
  },
  android: {
    intro: `Google Play offers many IPTV players for Android phones and tablets, so Krooz TV can travel with you wherever you have a [stable connection](${BUFFER}).`,
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we suggested and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays and pick your television.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is almost identical.',
    requirements: ['A PC with Windows 10 or 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, sign in as described in the next step. In VLC choose Media, Open Network Stream, paste your [M3U link](${LOGIN}) and press Play.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays one channel only', a: 'Open View, Playlist (Ctrl + L) to list every channel and jump between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Krooz TV in a native Mac App Store player or open the playlist in VLC, just as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, enter your Krooz TV login. In VLC choose File, Open Network, paste your [M3U link](${LOGIN}) and click Open.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store can need approval in System Settings, Privacy and Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you doubt a source.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Apps change fast, so the [Krooz TV team](/contact/) names one that works well on your exact model at the moment. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Is ${d.short} covered by the same plan as my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
