import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Krooz TV | Order the Best IPTV Subscription: Plan, Screens, Device';
const description =
  'Krooz TV order form: choose 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. 50,000+ channels, 200,000+ VOD in 4K and 24/7 support included.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order a Krooz TV IPTV subscription"
        lead="Choose a plan, the screens and your device, and this form writes the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Prefer to compare first? See the [prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
