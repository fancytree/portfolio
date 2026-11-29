/** The ERP case's decisions, reversals and iteration log, shared by both versions of the case. */
import { type Decision, type Reversal } from '../procurement-agent-kit/DecisionCards';
import { ERP_DECISION_SHOTS } from './erpDecisionShots';
import { ApprovalChainFlow, LaunchPhasesFlow } from './ErpDecisionDiagrams';
import { type IterationItem } from './DefDecisions';

export const reversals: Reversal[] = [
  { before: 'Hide real stock from customers.', evidence: 'The owner disagreed: customers can see it, opened up by login and order history later.', after: 'Visibility is a per-identity policy (anonymous, signed in, has ordered), never hard-coded.', source: 'UX.md · sales → owner' },
  { before: 'Invoice the moment an order closes.', evidence: 'Finance: B2B customers pay in batches, then ask for an invoice.', after: 'Invoice from paid orders, merge several orders, skip lines already invoiced.', source: 'UX.md · finance' },
  { before: 'Lock the order after approval, then issue the delivery note.', evidence: 'Customers add goods until the second before loading. Staff cope by reopening a new order.', after: 'Delivery notes are decoupled from the order; shipments are tracked per delivery, partial included.', source: 'UX.md · sales' },
  { before: 'The owner’s top pain is the whole picture.', evidence: 'Sales named a different pain: order and delivery-note coupling. Neither was wrong.', after: 'Solve both. The channel gap (stock, orders) and the loading-day edits each got a fix.', source: 'UX.md · owner vs sales' },
];


export const packagingDecision: Decision = {
  question: 'Where do packaging units (piece, box, carton) live?',
  source: 'Packaging units code spec',
  options: [
    { label: 'On the product', verdict: 'Shades of one product price differently.' },
    { label: 'On each SKU, stock in one base unit', verdict: 'One stock number; each unit has its own price.', chosen: true },
  ],
  evidence: 'One SKU sells by piece, box and carton.',
  tradeoff: 'Legacy SKUs needed migrating.',
  shot: { src: `/img/def-erp/decisions/e-packaging-units.webp?v=${ERP_DECISION_SHOTS['e-packaging-units'].v}`, ...ERP_DECISION_SHOTS['e-packaging-units'], alt: 'Sales order line set to Box, with a table of units: piece and box, each with its own price.', caption: 'Pick the unit per line; each unit carries its own price.' },
};

export const procurementDecision: Decision = {
  question: 'Keep the request → approval → order chain?',
  source: 'Procurement redesign doc · decision log',
  options: [
    { label: 'Keep three separate stages', verdict: 'A small team ends up approving itself.' },
    { label: 'Delete the request tables', verdict: 'Loses data and room to grow.' },
    { label: 'Fold approval into placing the order', verdict: 'Ordering needs the supplier’s confirmation.', chosen: true },
  ],
  evidence: 'Request pages were unreachable; no one reviews full-time.',
  tradeoff: 'Control is per order, not per line.',
  diagram: { node: <ApprovalChainFlow />, caption: 'The old chain stays in the data, hidden. Placing an order is the approval point.' },
};

export const builderDecision: Decision = {
  question: 'A free-form canvas, or a fixed set of modules?',
  source: 'Storefront builder code · home layout schema',
  options: [
    { label: 'Free-form page editor', verdict: 'Staff aren’t designers; a broken page reaches every salon.' },
    { label: 'Modules, draft before publish', verdict: 'Add, reorder, configure; nothing is live until published.', chosen: true },
  ],
  tradeoff: 'Each new module type needs development.',
  shot: { src: `/img/def-erp/decisions/e-storefront-modules.webp?v=${ERP_DECISION_SHOTS['e-storefront-modules'].v}`, ...ERP_DECISION_SHOTS['e-storefront-modules'], alt: 'Storefront builder: module library on the left, the live mini-program preview in the middle, settings on the right.', caption: 'Staff build the home page from modules, previewed in the real mini-program.' },
};

export const miniProgramDecisions: Decision[] = [
  {
    question: 'Redesign the storefront, or keep the look salons know?',
    source: 'Mini-program · home, sign-in, account',
    options: [
      { label: 'A fresh visual redesign', verdict: 'Salons reorder from habit and would relearn it.' },
      { label: 'Keep the layout, rewire what is behind it', verdict: 'Same blocks, now on live stock and prices.', chosen: true },
    ],
    tradeoff: 'Before and after look alike.',
    shot: { src: `/img/def-erp/decisions/e-keep-the-look.webp?v=${ERP_DECISION_SHOTS['e-keep-the-look'].v}`, ...ERP_DECISION_SHOTS['e-keep-the-look'], alt: 'The old and new mini-program home pages side by side, with the same layout.', caption: 'Same layout; every block now reads from the platform.' },
  },
  {
    question: 'What to build it on?',
    source: 'Mini-program code · Taro 4, React, TypeScript',
    options: [
      { label: 'Native WeChat code', verdict: 'Every screen and login written by hand.' },
      { label: 'Taro with WeChat’s own login', verdict: 'Same stack as the back office; no new accounts or SMS.', chosen: true },
    ],
    tradeoff: 'Customers without WeChat still order through staff.',
    shot: { src: `/img/def-erp/decisions/e-wechat-signin.webp?v=${ERP_DECISION_SHOTS['e-wechat-signin'].v}`, ...ERP_DECISION_SHOTS['e-wechat-signin'], alt: 'Mini-program sign-in screen with a Sign in with WeChat button and the benefits of linking.', caption: 'Sign in with WeChat; no separate account.' },
  },
  {
    question: 'How does a customer reach their own prices?',
    source: 'Mini-program code · registration and binding',
    options: [
      { label: 'Phone number and SMS', verdict: 'A new account, matched to a customer record by hand.' },
      { label: 'A one-time code from the platform', verdict: 'Scanning it binds WeChat to the customer record.', chosen: true },
    ],
    evidence: 'Every salon already had a customer record and prices.',
    tradeoff: 'Staff create one code per customer.',
    shot: { src: `/img/def-erp/decisions/e-pairing-code.webp?v=${ERP_DECISION_SHOTS['e-pairing-code'].v}`, ...ERP_DECISION_SHOTS['e-pairing-code'], alt: 'Store accounts page: a one-time pairing code for Bellezza Milano and the code card sent to the salon.', caption: 'A code on the customer’s record links their WeChat.' },
  },
  {
    question: 'Rebrand now, or launch fast and validate the data?',
    source: 'Mini-program commits · 24 Aug – 28 Sep 2026',
    options: [
      { label: 'Redesign the brand first', verdict: 'Months before a real order reaches the platform.' },
      { label: 'Launch fast, then rebrand', verdict: 'Real orders prove the data flow first.', chosen: true },
    ],
    diagram: { node: <LaunchPhasesFlow />, caption: 'Phase 1 connected every flow on the familiar look; the rebrand builds on proven data.' },
  },
];

export const iterations: IterationItem[] = [
  { date: 'Jun 2026', area: 'Returns', before: 'Pick a sales order first; one return per order.', after: 'Pick the customer, search SKUs into a cart, return across several orders.' },
  { date: 'Jul – Oct', area: 'Packaging units', before: 'Units attached loosely to products; fields drifted.', after: 'Pricing fields consolidated; default unit synced with SKU price and barcode.' },
  { date: 'Oct 6 – 12', area: 'Sales product picker', before: 'Tested standalone product rows against the SPU / SKU picker.', after: 'Ended the trial and removed the variant; kept the original picker and row-merging rules.' },
  { date: 'Sep 2026', area: 'Confirmations', before: 'Browser confirms with “Are you sure?”.', after: 'A shared dialog that lists consequences before stock or money moves.' },
  { date: 'Jun – Sep', area: 'Dashboards', before: 'One page for every login.', after: 'Role dashboards on one skeleton, then real data, chart and filter polish.' },
];
