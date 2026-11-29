'use client';

/** The guided tour of the DEF ERP case: one stop per idea, in the page's own order. */
import { TourGuide, type Stop } from '../procurement-agent-decisions/TourGuide';

const STOPS: Stop[] = [
  { target: 'problem', face: 'worried', action: 'shake', text: 'Before, the business ran on **two systems that could not sync**: a mini-program showing products, and an old inventory system. **People connected them by hand.**', dwell: 3000 },
  { target: 'research', face: 'focused', text: 'So I gave **the first week to understanding**: the owner, both systems, then shadowing sales, and walking through finance and the warehouse.', dwell: 5000 },
  { target: 'solution', face: 'smile', action: 'nod', text: 'The old tools could not be changed, so I **built a new platform**: **one source of truth**, from order to invoice.', dwell: 4000 },
  { target: 'architecture', face: 'neutral', text: 'First, I **mapped the architecture of the whole platform**. Nearly every area is new or rebuilt, and **sales** runs through all of it.', dwell: 4000 },
  { target: 'system', face: 'focused', action: 'nod', text: 'Then I set **one set of rules for every screen**: written guidelines and reusable components, for **design** and **the coding agent** alike.', dwell: 8000 },
  { target: 'building', face: 'smile', action: 'nod', text: 'While building, I was **in the shop 1–2 days a week**. I shared one **Trello board, 247 cards**, with them: staff asked, tested and commented there.', dwell: 5000 },
  { target: 'flow', face: 'thinking', text: 'Now **let’s follow a sale**, starting with the workflow. Buyers order **at the counter, in a WeChat chat, or in the mini-program**, and all three end in **one sales order**. Tap a tab to compare.', dwell: 6000 },
  { target: 'screen', whole: true, face: 'focused', action: 'nod', text: 'Counter and chat orders share **one screen**: who is buying, what is in stock, and **an order that can wait**.', dwell: 5000 },
  { target: 'search-remember', face: 'smile', text: 'I put a lot of work into search. First, the user **types what they remember**: a name, a brand or a code.', dwell: 3000 },
  { target: 'search-loose', face: 'focused', action: 'nod', text: 'And it **forgives loose typing**: a brand with a shade, a code without dashes, even a typo.', dwell: 3000 },
  { target: 'search-pinyin', face: 'smile', action: 'wink', text: 'For a Chinese name, **pinyin initials** are enough.', dwell: 2000 },
  { target: 'search-series', face: 'neutral', text: 'A buyer may take dozens of shades, so the user **ticks them all and adds once**.', dwell: 3000 },
  { target: 'search-item', face: 'happy', text: 'Or types just enough to land on **one exact shade**.', dwell: 2000 },
  { target: 'delivery', whole: true, face: 'thinking', action: 'tilt', text: 'Once an order is placed, staff need to **track its status**. Customers add goods right up to loading, so it **stays open** and ships in **several deliveries**, each with its DDT.', dwell: 5000 },
  { target: 'cadence', face: 'thinking', text: 'Sales wanted to invoice at once, but business customers **pay in batches**. The design serves both.', dwell: 4000 },
  { target: 'invoice', whole: true, face: 'focused', action: 'nod', text: 'Finance **bills several orders together**, without billing anything twice.', dwell: 5000 },
  { target: 'storefront', whole: true, face: 'smile', text: 'Staff **build the mini-program’s home page in the same system**. Buyers see nothing until Publish.', dwell: 5000 },
  { target: 'results', face: 'happy', action: 'hop', text: 'A month after launch, customers placed **86% of orders** themselves.', dwell: 3000 },
  { target: 'before-now', face: 'happy', action: 'laugh', text: 'And **each problem from the start** has an answer. **Sales have more energy for customers**, the warehouse sees what to move, and invoices export ready to import.\n\nTap me to go again.', dwell: 6000 },
];

const GREETING = 'Hi! I designed and built this platform so a beauty wholesaler runs on **one set of data**, and **customers can order on their own**. Quick tour?';

export default function ErpTour() {
  return <TourGuide stops={STOPS} greeting={GREETING} memory="def-erp-case-guide" />;
}
