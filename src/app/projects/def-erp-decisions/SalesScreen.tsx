/** The sales screen, each marked place told from what the salesperson needs there. */
import AnnotatedShot, { type Note } from '../procurement-agent-decisions/AnnotatedShot';

const DECISIONS: Note[] = [
  { title: 'Know who is buying', body: 'Sales check the tier and what is owed before quoting or taking part payment.', box: [286, 24, 590, 90], side: 'top' },
  { title: 'Pick a series, or one item', body: 'Sales tick dozens of shades under one product, or search an exact one and get that SKU alone.', box: [292, 150, 584, 334], side: 'bottom' },
  { title: 'Catch shortages before promising', body: 'Sales see stock while adding items, and a red warning flags too many.', box: [820, 503, 456, 58], side: 'right' },
  { title: 'Pause without losing work', body: 'When a customer interrupts or a reply is slow, sales hold the order for later.', box: [1194, 73, 212, 42], side: 'right' },
];

export default function SalesScreen() {
  return (
    <AnnotatedShot
      tour="screen"
      src="/img/def-erp/story/sales-screen-multiselect.webp"
      alt="Sales screen: the customer with tier and credit on top, Hold and Resume beside them, a product search open on four shades with their stock, three of them ticked, and an order line marked as oversold."
      notes={DECISIONS}
    />
  );
}
