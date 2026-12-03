import { ScreenCallouts, type Screen } from './ScreenCallouts';
import styles from './SavedTradeoff.module.css';

/* One point per screen: why it was set aside, or why it was chosen. The heading states what was given up. */
const saved: Screen[] = [
  { shot: 'tab-earlier', name: 'Earlier: save the whole range', chosen: false, marks: [
    { left: 270, top: 434, width: 98, height: 55, title: 'All 12 shades at once', body: 'One tap saves the range, so they hunt for the shade again.', cost: true },
  ] },
  { shot: 'tab-earlier-v2', name: 'Now: save one SKU', chosen: true, marks: [
    { left: 208, top: 426, width: 164, height: 68, flip: true, title: 'One card, one SKU', body: 'Saving keeps the exact shade; a single-SKU product saves on tap.' },
  ] },
  { shot: 'tab-saved-v2', name: 'Saved tab: reasons to return', chosen: true, marks: [
    { left: 8, top: 154, width: 374, height: 400, flip: true, title: 'Reasons come first', body: 'New shades in my ranges and offers on what they buy sit above what is saved. 13% of range buyers take a new shade; others, 1%.' },
  ] },
];

const again: Screen[] = [
  { shot: 'buy-by-product-v2', name: 'Option A: by product', marks: [
    { left: 14, top: 188, width: 362, height: 524, flip: true, title: 'Item by item', body: 'Reordering means tapping item by item.' },
  ] },
  { shot: 'tab-buy-v2', name: 'Option B: by order', marks: [
    { left: 12, top: 160, width: 366, height: 208, flip: true, title: 'Reorder at a glance', body: 'Help them recognise an order and repeat it.' },
  ] },
  { shot: 'buy-order-items-v2', name: '', marks: [
    { left: 20, top: 164, width: 350, height: 318, flip: true, title: 'Pick what to repeat', body: 'Tick the items and adjust quantities, then Add to Bag.' },
  ] },
];

/** The two reorder options, side by side, and what is still unknown. */
const againCompare = [
  { name: 'A · by product', gain: 'One tap puts a single item back, at its last quantity.', cost: 'Repeating a whole order means tapping item by item.' },
  { name: 'B · by order', gain: 'Recognise an order and repeat it in one go.', cost: 'No one-tap for a single item.' },
];

const groups = {
  saved: { title: 'Saved', line: 'I gave up saving a whole range of shades to bring merchants back.', screens: saved },
  again: { title: 'Buy again', line: 'I do not know which is better, so I plan to A/B test.', screens: again },
};

/** One tab's decision, with its screens. */
/** Where the case tour can stop, as columns of the screens row: from the first column to the last. */
type TourSpan = { id: string; from: number; to: number };

function Trade({ group, grouped, spans, children }: { group: { title: string; line: string; screens: Screen[] }; grouped?: boolean; spans?: TourSpan[]; children?: React.ReactNode }) {
  return (
    <div className={`${styles.solo} ${grouped ? styles.grouped : ''}`}>
      <section className={styles.group} aria-label={`${group.title} trade-off`}>
        <div className={styles.head}>
          <p className={styles.title}>{group.title}</p>
          <p className={styles.line}>{group.line}</p>
        </div>
        <div className={styles.stage}>
          <ScreenCallouts screens={group.screens} />
          {spans ? (
            <div className={styles.spans} aria-hidden="true">
              {spans.map((s) => <div key={s.id} data-mei-tour={s.id} style={{ gridColumn: `${s.from} / ${s.to + 1}` }} />)}
            </div>
          ) : null}
        </div>
        {children}
      </section>
    </div>
  );
}

/** The Saved tab: reasons to return instead of a wishlist. */
export function SavedTradeoff() {
  return <Trade group={groups.saved} spans={[{ id: 'saved-sku', from: 1, to: 2 }, { id: 'saved-reasons', from: 3, to: 3 }]} />;
}

/** The Buy again tab: two ways to reorder, still to be tested. */
export function BuyAgainTradeoff() {
  return (
    <Trade group={groups.again} grouped>
      <div className={styles.compare}>
        {againCompare.map((c) => (
          <dl key={c.name} className={styles.option}>
            <dd><span>Gain</span>{c.gain}</dd>
            <dd><span>Cost</span>{c.cost}</dd>
          </dl>
        ))}
        <p className={styles.verdict}>Both are plausible. Which one merchants reorder with more easily needs an A/B test.</p>
      </div>
    </Trade>
  );
}
