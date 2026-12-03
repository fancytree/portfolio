'use client';

/** The guided tour of the mini-program case: one stop per idea, in the page's own order. */
import { TourGuide, type Stop } from '../procurement-agent-decisions/TourGuide';

const STOPS: Stop[] = [
  { target: 'problem', face: 'worried', action: 'shake', text: 'Merchants are **salons, barbers and nail studios**, but the store was a shop template made for shoppers. A hair salon never buys nail polish, yet it **saw every category**.', dwell: 3500 },
  { target: 'research', face: 'focused', action: 'nod', text: 'What brings merchants back? I **interviewed 7 merchants and 2 sales staff**, then **checked it against 7,354 orders**. The widths show how many orders took each path.', dwell: 6000 },
  { target: 'findings', face: 'smile', action: 'nod', text: 'They come back for **four things**: new items from their brands, restocks, offers and reordering. All are about **what they already buy**, so it gets **its own tab, Saved**.', dwell: 5000 },
  { target: 'structure', face: 'neutral', text: 'So the app **starts from what a merchant already buys**: four tabs, one job each.', dwell: 3000 },
  { target: 'home', face: 'smile', action: 'nod', text: 'Open the app and **a merchant’s own trade comes first**: Home follows their categories.', dwell: 4000 },
  { target: 'categories', face: 'thinking', text: '**Only what matches a merchant’s categories** reaches For you: the gel colour and gloves, not the styling chair. Switch merchants to compare.', dwell: 6000 },
  { target: 'saved-sku', face: 'focused', action: 'nod', text: 'Merchants save **the exact shade** they want: one SKU, not a whole range, so they **don’t hunt for it again**.', dwell: 3500 },
  { target: 'saved-reasons', face: 'smile', action: 'nod', text: 'And Saved **pulls merchants back**: **Your ranges** flags new shades, **On offer** shows deals on what they already buy.', dwell: 3500 },
  { target: 'heart', face: 'smile', text: 'Saving **never gets in the way of buying**: the heart stays away from Add to Bag.', dwell: 4000 },
  { target: 'again', face: 'thinking', action: 'tilt', text: '**Buy again** helps merchants reorder what they bought in the last three months. Which is easier, **by product** or **by order**? I don’t know yet, so I plan to **A/B test**.', dwell: 4500 },
  { target: 'restock', face: 'smile', action: 'nod', text: '**Restock** answers whether what a merchant needs is back. A **sold-out item** or **a product the store doesn’t carry** can be registered.', dwell: 5000 },
  { target: 'choosing', face: 'focused', action: 'nod', text: 'Shades are bought **a few at a time**, so a long range is listed in parts and **the total stays in view**. 59% of shade purchases took two or more.', dwell: 6000 },
  { target: 'inbag', face: 'thinking', text: 'A small mark shows **what a merchant has already added**, whatever the count.', dwell: 4000 },
  { target: 'language', face: 'neutral', text: 'A quiet look, so **the products carry the colour** merchants choose.', dwell: 4000 },
  { target: 'try', whole: true, face: 'happy', action: 'hop', text: 'Now try it: **move the pointer in** and take over.\n\nTap me to go again.', dwell: 8000 },
];

const GREETING = 'Hi! I rebuilt a **retail storefront for merchants**, around what they come back for. Quick tour?';

export default function MiniProgramTour() {
  return <TourGuide stops={STOPS} greeting={GREETING} memory="def-miniprogram-case-guide" />;
}
