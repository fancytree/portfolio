'use client';

/**
 * Who does what from order to delivery, one swimlane for each way to buy: at the
 * counter, in a WeChat chat, in the mini-program. One shows at a time. A chat order
 * takes an extra round first, in red: stock is checked and agreed before there is an
 * order.
 */
import { useState } from 'react';
import { Calculator, MessageCircle, Monitor, Smartphone, Store, Truck, UserRound, Headset, type LucideIcon } from 'lucide-react';
import { CaseButton } from '../../components/case-kit/CaseButton';
import styles from './Story.module.css';

const LINK = 'var(--case-flow-link)';
const EXTRA = 'var(--case-flow-break)';
const INK = 'var(--case-ink)';
const COPY = 'var(--case-copy)';
const MUTED = 'var(--case-muted)';
const WHITE = 'var(--case-white)';
const BODY = 'var(--case-font-body)';
const HEAD = 'var(--case-font-heading)';

const LANES: { name: string; Icon: LucideIcon }[] = [
  { name: 'BUYER', Icon: UserRound },
  { name: 'SALES', Icon: Headset },
  { name: 'SYSTEM', Icon: Monitor },
  { name: 'WAREHOUSE & DELIVERY', Icon: Truck },
  { name: 'FINANCE', Icon: Calculator },
];
const [BUYER, SALES, SYSTEM, WAREHOUSE, FINANCE] = [0, 1, 2, 3, 4];

type Node = {
  id: string; lane: number; row: number; title: string; note?: string;
  /** Depends on the order. */
  maybe?: boolean;
  /** Part of the extra round in a chat order. */
  extra?: boolean;
  /** Where every way of buying ends up. */
  end?: boolean;
};
type Flow = { id: string; name: string; Icon: LucideIcon; summary: string; nodes: Node[]; edges: [string, string][] };

const n = (id: string, lane: number, row: number, title: string, note?: string, more?: Partial<Node>): Node => ({ id, lane, row, title, note, ...more });

/** Payment, picking, shipment and tracking: drawn the same way in all three. */
const pickAndShip = (row: number, delivery: string) => [
  n('confirm', SALES, row, 'Confirms shipment', 'Rechecks shortages'),
  n('out', SYSTEM, row + 1, 'Stock goes out'),
  n('take', BUYER, row + 2, 'Takes or collects', 'In the store', { maybe: true }),
  n('ddt', SYSTEM, row + 2, 'Creates the DDT', 'For delivery', { maybe: true }),
  n('deliver', WAREHOUSE, row + 2, 'Delivers', delivery, { maybe: true }),
  n('track', SYSTEM, row + 3, 'Tracks shipping', 'Every order has a status', { end: true }),
];
const SHIP_EDGES: [string, string][] = [
  ['confirm', 'out'], ['out', 'take'], ['out', 'ddt'], ['ddt', 'deliver'], ['take', 'track'], ['deliver', 'track'],
];

const FLOWS: Flow[] = [
  {
    id: 'counter',
    Icon: Store,
    name: 'At the counter',
    summary: 'The buyer picks products and sales open the order, which can be held. The system prices it by customer type. Goods come from the store, the warehouse, or both, and saving the order reserves stock. The buyer pays in full or in part, and finance collects what is owed and invoices. Sales confirm the shipment, stock goes out, and the buyer takes the goods or has them delivered with a delivery note. Shipping is tracked.',
    nodes: [
      n('pick', BUYER, 0, 'Picks products', 'At the counter'),
      n('open', SALES, 1, 'Opens the order', 'Can hold it'),
      n('price', SYSTEM, 2, 'Prices the order', 'By customer type'),
      n('shelf', SALES, 3, 'Takes shelf items', 'Small ones in store', { maybe: true }),
      n('bring', WAREHOUSE, 3, 'Brings the rest', 'To the store', { maybe: true }),
      n('save', SYSTEM, 4, 'Saves the order', 'Stock reserved'),
      n('pay', BUYER, 5, 'Pays', 'In full or in part'),
      n('record', SYSTEM, 5, 'Records payment', 'And what is owed'),
      n('invoice', FINANCE, 5, 'Collects and invoices', 'What is still owed'),
      ...pickAndShip(6, 'To the buyer'),
    ],
    edges: [
      ['pick', 'open'], ['open', 'price'], ['price', 'shelf'], ['price', 'bring'], ['shelf', 'save'], ['bring', 'save'],
      ['save', 'pay'], ['pay', 'record'], ['record', 'invoice'], ['record', 'confirm'], ...SHIP_EDGES,
    ],
  },
  {
    id: 'chat',
    Icon: MessageCircle,
    name: 'In a WeChat chat',
    summary: 'The buyer sends a list by text or voice. Before there is an order, sales check each item in a draft, the system shows what is missing, sales report shortages, and the buyer confirms what is there. The system then saves the order and reserves stock. Sales take small items from the shelf and the warehouse picks the rest; new shortages go back to the buyer. After payment, sales confirm the shipment, stock goes out, and the buyer collects or the goods are delivered with a delivery note. Shipping is tracked.',
    nodes: [
      n('list', BUYER, 0, 'Sends a list', 'Text or voice'),
      n('draft', SALES, 1, 'Checks each item', 'In a draft', { extra: true }),
      n('missing', SYSTEM, 2, 'Shows what is missing', 'Short on stock', { extra: true }),
      n('report', SALES, 3, 'Reports shortages', 'Wait or remove', { extra: true }),
      n('agree', BUYER, 4, 'Confirms the order', 'What is there', { extra: true }),
      n('save', SYSTEM, 5, 'Saves the order', 'Stock reserved'),
      n('shelf', SALES, 6, 'Takes shelf items', 'Small ones in store', { maybe: true }),
      n('picking', WAREHOUSE, 6, 'Picks the rest', 'From the warehouse', { maybe: true }),
      n('again', SALES, 7, 'Raises new shortages', 'With the buyer', { maybe: true }),
      n('pay', BUYER, 8, 'Pays', 'In full or in part'),
      n('record', SYSTEM, 8, 'Records payment', 'And what is owed'),
      n('invoice', FINANCE, 8, 'Reconciles', 'And invoices'),
      ...pickAndShip(9, 'Own round or courier'),
    ],
    edges: [
      ['list', 'draft'], ['draft', 'missing'], ['missing', 'report'], ['report', 'agree'], ['agree', 'save'],
      ['save', 'shelf'], ['save', 'picking'], ['shelf', 'again'], ['picking', 'again'], ['again', 'pay'],
      ['pay', 'record'], ['record', 'invoice'], ['record', 'confirm'], ...SHIP_EDGES,
    ],
  },
  {
    id: 'mini',
    Icon: Smartphone,
    name: 'In the mini-program',
    summary: 'The buyer orders alone and the system prices the order and reserves stock. The buyer pays offline, sales confirm the payment, the system records it, and finance reconciles and invoices. Sales take small items from the shelf and the warehouse picks the rest. Sales confirm the shipment, stock goes out, and the buyer collects or the goods are delivered with a delivery note. Shipping is tracked and the buyer follows it in the mini-program.',
    nodes: [
      n('order', BUYER, 0, 'Places the order', 'At their own price'),
      n('price', SYSTEM, 1, 'Prices the order', 'Stock reserved'),
      n('pay', BUYER, 2, 'Pays', 'Offline'),
      n('paid', SALES, 2, 'Confirms payment'),
      n('record', SYSTEM, 2, 'Records payment'),
      n('invoice', FINANCE, 2, 'Reconciles', 'And invoices'),
      n('shelf', SALES, 3, 'Takes shelf items', 'Small ones in store', { maybe: true }),
      n('picking', WAREHOUSE, 3, 'Picks the rest', 'From the warehouse', { maybe: true }),
      ...pickAndShip(4, 'Own round or courier'),
      n('follow', BUYER, 8, 'Follows progress', 'In the mini-program'),
    ],
    edges: [
      ['order', 'price'], ['price', 'pay'], ['pay', 'paid'], ['paid', 'record'], ['record', 'invoice'],
      ['record', 'shelf'], ['record', 'picking'], ['shelf', 'confirm'], ['picking', 'confirm'], ...SHIP_EDGES,
      ['track', 'follow'],
    ],
  },
];

const LANE = 184;
const ROW = 84;
const BOX_W = 164;
const BOX_H = 56;
const x = (lane: number) => 112 + lane * LANE;
const y = (row: number) => 92 + row * ROW;

/** Along a row from side to side; otherwise down, across in the gap above the target, and down. */
function route(from: Node, to: Node) {
  if (from.row === to.row) {
    const way = to.lane > from.lane ? 1 : -1;
    return `M${x(from.lane) + (way * BOX_W) / 2} ${y(from.row)} H${x(to.lane) - way * (BOX_W / 2 + 2)}`;
  }
  const turn = y(to.row) - BOX_H / 2 - (ROW - BOX_H) / 2;
  return `M${x(from.lane)} ${y(from.row) + BOX_H / 2} V${turn} H${x(to.lane)} V${y(to.row) - BOX_H / 2 - 2}`;
}

function Swimlane({ flow }: { flow: Flow }) {
  const id = `def-sales-${flow.id}`;
  const last = Math.max(...flow.nodes.map((node) => node.row));
  const chat = flow.nodes.some((node) => node.extra);
  const height = y(last) + 80;
  const byId = new Map(flow.nodes.map((node) => [node.id, node]));
  return (
    <div className="case-diagram-scroll" tabIndex={0} role="region" aria-label={`Sales flow ${flow.name.toLowerCase()}; scroll horizontally on small screens`}>
      <svg viewBox={`0 0 960 ${height}`} role="img" aria-labelledby={`${id}-t ${id}-d`}>
        <title id={`${id}-t`}>{`Buying ${flow.name.toLowerCase()}, by role`}</title>
        <desc id={`${id}-d`}>{flow.summary}</desc>
        <defs>
          <marker id={`${id}-a`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 Z" fill={COPY} /></marker>
          <marker id={`${id}-x`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 Z" fill={EXTRA} /></marker>
        </defs>
        <rect width="960" height={height} fill={WHITE} />
        {LANES.map(({ name, Icon }, i) => (
          <g key={name}>
            <Icon x={x(i) - BOX_W / 2} y="18" width="16" height="16" color={INK} aria-hidden="true" />
            <text x={x(i) - BOX_W / 2 + 24} y="32" fill={INK} fontFamily={HEAD} fontSize="var(--case-text-14)">{name}</text>
          </g>
        ))}
        {[1, 2, 3, 4].map((i) => <path key={i} d={`M${20 + i * LANE} 18 V${height - 52}`} stroke="var(--case-line)" strokeDasharray="4 4" />)}

        {flow.edges.map(([a, b]) => {
          const from = byId.get(a)!;
          const to = byId.get(b)!;
          // the extra round runs from the first red box to the order it leads to
          const extra = Boolean(from.extra || to.extra);
          return <path key={`${a}-${b}`} d={route(from, to)} fill="none" stroke={extra ? EXTRA : COPY} strokeWidth={extra ? 'var(--case-focus-width)' : 'var(--case-border-width)'} markerEnd={`url(#${id}-${extra ? 'x' : 'a'})`} />;
        })}
        {flow.nodes.map((node) => (
          <g key={node.id}>
            <rect x={x(node.lane) - BOX_W / 2} y={y(node.row) - BOX_H / 2} width={BOX_W} height={BOX_H} rx="8" fill={node.end ? LINK : WHITE} stroke={node.end ? LINK : node.extra ? EXTRA : COPY} strokeWidth={node.extra ? 'var(--case-focus-width)' : 'var(--case-border-width)'} strokeDasharray={node.maybe ? '5 4' : undefined} />
            <text x={x(node.lane)} y={y(node.row) + (node.note ? -4 : 5)} textAnchor="middle" fill={node.end ? WHITE : INK} fontFamily={BODY} fontSize="var(--case-text-14)" fontWeight="var(--case-weight-strong)">{node.title}</text>
            {node.note && <text x={x(node.lane)} y={y(node.row) + 16} textAnchor="middle" fill={node.end ? WHITE : MUTED} fontFamily={BODY} fontSize="var(--case-text-12)">{node.note}</text>}
          </g>
        ))}

        <g fontFamily={BODY} fontSize="var(--case-text-12)" fill={COPY}>
          <rect x="20" y={height - 28} width="22" height="14" rx="3" fill={WHITE} stroke={COPY} strokeDasharray="5 4" />
          <text x="50" y={height - 17}>Depends on the order</text>
          {chat && <>
            <rect x="230" y={height - 28} width="22" height="14" rx="3" fill={WHITE} stroke={EXTRA} strokeWidth="var(--case-focus-width)" />
            <text x="260" y={height - 17} fill={EXTRA}>Extra round in a chat order: check stock before ordering</text>
          </>}
        </g>
      </svg>
    </div>
  );
}

export default function SalesFlow() {
  const [shown, setShown] = useState(FLOWS[0].id);
  const flow = FLOWS.find((item) => item.id === shown) ?? FLOWS[0];
  return (
    <div>
      <div className={styles.ways} role="group" aria-label="Ways to buy">
        {FLOWS.map((item, i) => (
          <CaseButton key={item.id} variant="tab" aria-pressed={item.id === flow.id} onClick={() => setShown(item.id)}>
            <item.Icon size={16} aria-hidden="true" />
            {i + 1} · {item.name}
          </CaseButton>
        ))}
      </div>
      <Swimlane flow={flow} />
    </div>
  );
}
