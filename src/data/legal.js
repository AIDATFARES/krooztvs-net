import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare a
 * WhatsApp message). Bracketed placeholders mark details the operator still has
 * to add. While `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Krooz TV”, “we”, “us”)` : 'Krooz TV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Krooz TV | Terms of Service: Orders, Screens and Household Use',
    metaDescription: 'Krooz TV terms of service in plain English: how orders and activation work, the screen limit on each plan, household use, refunds, support and fair use of the service.',
    description: 'The rules for using this website and for holding a Krooz TV subscription.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to every visit to ${domain} and to every subscription supplied by ${operator}. By placing an order you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the service is', p: ['Krooz TV provides access to an internet television service. When your order is confirmed we send login details, which you type into a compatible player app built by a third party. We do not make, sell or control those apps.', 'The line-up changes over time. If a certain channel matters to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website does not take payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the available payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a fixed number of screens to play at the same time. You may install the player on extra devices, but only that number can stream together.', 'Your login is meant for your own household. Sharing it outside your home, reselling it or publishing it online is not allowed, and lines used in this way can be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service unlawfully, not to interfere with it, not to record or redistribute streams, and not to bypass any technical limit.'] },
      { h: '6. Refunds', p: ['Refund requests are dealt with under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, but your experience also relies on things outside our control, such as your internet line, your device and third-party apps. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect content owners. The [DMCA & Copyright Policy](/dmca/) describes how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, Krooz TV is not liable for indirect or consequential loss connected with the service. Nothing in these terms limits your statutory consumer rights.'] },
      { h: '10. Changes to the terms', p: ['We may update these terms from time to time. The date at the top shows the version currently in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Krooz TV | Privacy Policy: What We Keep and Why',
    metaDescription: 'Krooz TV privacy policy: no user accounts, no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and how to exercise your rights.',
    description: 'What this website and the Krooz TV team collect, why they collect it, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. On this website', p: ['The site has no customer accounts and does not keep what you type into its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing is sent until you press send inside WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and the pages requested, in order to deliver the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. A single session value is stored in your browser so the WhatsApp tip stays closed once you dismiss it. If that ever changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process orders and give support. WhatsApp is operated by WhatsApp LLC / Meta, and its own policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are kept only as long as they are needed to run the service and meet legal duties, and are then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers needed to run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you additional rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Krooz TV | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'Krooz TV refund policy: report a technical fault within 5 days of buying your plan and, if support cannot fix it, ask for a refund. Clear steps and conditions.',
    description: 'When a Krooz TV subscription qualifies for a refund, and how to request one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before you pay. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot solve it in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. Cases not covered', p: ['Refunds cover faults on our side that support cannot repair. They are not normally given when the cause is an internet connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us the chance to fix it', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds are returned through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not reduce any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Krooz TV | DMCA and Copyright Policy: Notices and Counter-Notices',
    metaDescription: 'Krooz TV DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with Krooz TV, and how counter-notices work.',
    sections: [
      { h: '1. Our approach', p: ['Krooz TV respects the rights of content owners and expects its customers to do the same. Every copyright notice is reviewed, and valid notices are acted on, which can include removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described well enough for us to find it', 'Your full name, postal address, telephone number and email address', 'A statement in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are entitled to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who repeatedly infringe copyright.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their respective owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
