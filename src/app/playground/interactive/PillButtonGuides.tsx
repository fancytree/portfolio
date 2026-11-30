'use client';

// Redline overlay for the pill button: measures the real button and shows why
// its spacing works. Numbers are the pixels on screen, so they move with the size.

import { useEffect, useState } from 'react';
import styles from './PillButtonGuides.module.css';

type Box = { left: number; right: number; top: number; bottom: number };
type End = {
  side: 'left' | 'right';
  icon: boolean;
  // from the button's end to whatever sits next to it
  space: number;
};
type Measure = {
  button: Box;
  icon: Box | null;
  ends: [End, End];
  gap: { from: number; to: number } | null;
  radius: number;
  inset: number;
  // the preview's width, to keep the callouts inside it
  width: number;
};

// how much of an r × r corner the curve cuts away
const CUT = 1 - Math.PI / 4;

function measure(button: HTMLElement, origin: HTMLElement): Measure {
  const base = origin.getBoundingClientRect();
  const box = (element: Element): Box => {
    const r = element.getBoundingClientRect();
    return { left: r.left - base.left, right: r.right - base.left, top: r.top - base.top, bottom: r.bottom - base.top };
  };

  const style = getComputedStyle(button);
  const outer = box(button);
  const first = button.firstElementChild!;
  const last = button.lastElementChild!;
  const isIcon = (element: Element) => element.getAttribute('aria-hidden') === 'true';
  const icon = [first, last].find(isIcon);

  return {
    button: outer,
    icon: icon ? box(icon) : null,
    ends: [
      { side: 'left', icon: isIcon(first), space: box(first).left - outer.left },
      { side: 'right', icon: isIcon(last), space: outer.right - box(last).right },
    ],
    gap: first === last ? null : { from: box(first).right, to: box(last).left },
    radius: parseFloat(style.borderTopLeftRadius),
    inset: parseFloat(style.paddingTop),
    width: base.width,
  };
}

type Props = {
  button: HTMLElement | null;
  // the icon's shape and the button's end share a centre
  concentric: boolean;
  // out of the way while the button is animating
  hidden: boolean;
};

export default function PillButtonGuides({ button, concentric, hidden }: Props) {
  const [m, setMeasure] = useState<Measure | null>(null);

  useEffect(() => {
    const origin = button?.parentElement;
    if (!button || !origin) return;
    const update = () => setMeasure(measure(button, origin));
    // size changes (fonts, card width) and edits (radius, icon, side)
    const resize = new ResizeObserver(update);
    resize.observe(button);
    resize.observe(origin);
    const edits = new MutationObserver(update);
    edits.observe(button, { attributes: true, childList: true, subtree: true });
    return () => {
      resize.disconnect();
      edits.disconnect();
    };
  }, [button, hidden]);

  if (!m) return null;

  const { button: b, radius, inset } = m;
  const height = b.bottom - b.top;
  const pill = height / 2;
  const px = (value: number) => Math.round(value * 10) / 10;
  // the width of straight edge that holds as much empty area as the curve cuts
  const extra = (radius * radius * CUT) / pill;

  const dim = b.bottom + 18;
  const spans = [
    { from: b.left, to: b.left + m.ends[0].space },
    ...(m.gap ? [m.gap] : []),
    { from: b.right - m.ends[1].space, to: b.right },
  ];

  // the right-hand text end carries the labels when both ends are text
  const iconEnd = m.ends.find((end) => end.icon);
  const textEnd = [...m.ends].reverse().find((end) => !end.icon);
  // an icon on its own is both ends at once: one shape, one centred callout
  const iconOnly = m.ends.every((end) => end.icon) && !m.gap;
  // the callouts share one row, a little wider than the button and never so
  // narrow that the two meet
  const side = Math.max(6, Math.min(b.left - 48, m.width / 2 - 150));

  return (
    <div className={styles.guides} data-hidden={hidden || undefined} aria-hidden="true">
      <svg className={styles.drawing}>
        <rect className={styles.frame} x={b.left} y={b.top} width={b.right - b.left} height={height} />

        {m.ends.slice(0, iconOnly ? 1 : 2).map((end) => {
          const left = end.side === 'left';
          const edge = left ? b.left : b.right;
          const inward = left ? 1 : -1;

          if (end.icon && m.icon) {
            const size = m.icon.right - m.icon.left;
            return (
              <g key={end.side} className={styles.concentric}>
                <rect x={left ? b.left : b.right - height} y={b.top} width={height} height={height} rx={radius} />
                <rect
                  className={styles.inner}
                  x={m.icon.left}
                  y={m.icon.top}
                  width={size}
                  height={size}
                  rx={Math.max(0, radius - inset)}
                />
              </g>
            );
          }

          if (radius < 1) return null;
          const optical = edge + inward * extra;
          return (
            <g key={end.side}>
              <rect className={styles.area} x={Math.min(edge, optical)} y={b.top} width={extra} height={height} />
              {/* the square corner the curve gives up, outlined from where it starts */}
              <path className={styles.corner} d={`M${edge + inward * radius} ${b.top}H${edge}V${b.bottom}h${inward * radius}`} />
              <line className={styles.optical} x1={optical} x2={optical} y1={b.top - 8} y2={b.bottom + 8} />
              {end === textEnd && radius >= 8 && (
                <g className={styles.radius} transform={`translate(${edge - inward * 12} ${b.top})`}>
                  <path d={`M-4 0h8M0 0v${radius}M-4 ${radius}h8`} />
                  <text x={-inward * 8} y={radius / 2} textAnchor={left ? 'end' : 'start'}>
                    r
                  </text>
                </g>
              )}
            </g>
          );
        })}

        <Dimensions spans={spans} y={dim} />
      </svg>

      <div className={styles.callouts} style={{ left: side, right: side, bottom: `calc(100% - ${b.top - 8}px)` }}>
        {iconEnd && (
          <div className={styles.callout} data-side={iconOnly ? 'center' : iconEnd.side}>
            <span className={styles.badge}>✓ {concentric ? 'Concentric' : 'Even inset'}</span>
            <span className={styles.teal}>
              {px(inset)} all around
              <br />
              icon {px(m.icon!.right - m.icon!.left)}
            </span>
          </div>
        )}

        {textEnd && (
          <div className={styles.callout} data-side={textEnd.side}>
            <span className={styles.badge}>✓ Optical space {px(textEnd.space - extra)}</span>
            <span className={styles.yellow}>
              {radius < 1 ? (
                <>square end<br />nothing to add</>
              ) : radius >= pill - 0.5 ? (
                <>same area<br />r × (1 − π/4) = {px(extra)}</>
              ) : (
                <>same area<br />r²/pill × (1 − π/4) = {px(extra)}</>
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

type Span = { from: number; to: number };

function Dimensions({ spans, y }: { spans: Span[]; y: number }) {
  return spans.map((span) => (
    <g key={span.from} className={styles.dimension}>
      <path d={`M${span.from} ${y - 7}v14M${span.to} ${y - 7}v14M${span.from} ${y}H${span.to}`} />
      <text x={(span.from + span.to) / 2} y={y + 24} textAnchor="middle">
        {Math.round((span.to - span.from) * 10) / 10}
      </text>
    </g>
  ));
}
