'use client';

// The pill button, with its vertical padding, radius, layout and icon style left open to the visitor.
// The icon follows the radius until one is picked by hand.

import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { PillButton } from '@/components/ui/pill-button';
import PillButtonGuides from './PillButtonGuides';
import styles from './PillButtonLab.module.css';

const frame = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 } as const;
const round = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function Sharp() {
  return (
    <svg {...frame} strokeLinecap="butt" strokeLinejoin="miter">
      <path d="M3 3h18v18H3z" />
      <path d="m7.5 12 3 3 6-6" />
    </svg>
  );
}

function Soft() {
  return (
    <svg {...frame} {...round}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  );
}

function Squircle() {
  return (
    <svg {...frame} {...round}>
      <path d="M12 2.5c7 0 9.5 2.5 9.5 9.5s-2.5 9.5-9.5 9.5S2.5 19 2.5 12 5 2.5 12 2.5Z" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  );
}

function Circle() {
  return (
    <svg {...frame} {...round}>
      <circle cx="12" cy="12" r="10" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  );
}

// each style suits the roundness up to `upTo` percent
const ICONS = [
  { id: 'sharp', name: 'Sharp', upTo: 10, Icon: Sharp },
  { id: 'soft', name: 'Soft', upTo: 45, Icon: Soft },
  { id: 'squircle', name: 'Squircle', upTo: 75, Icon: Squircle },
  { id: 'circle', name: 'Circle', upTo: 100, Icon: Circle },
] as const;

const LAYOUTS = [
  { id: 'start', name: 'Icon left' },
  { id: 'end', name: 'Icon right' },
  { id: 'icon', name: 'Icon only' },
  { id: 'text', name: 'Text only' },
] as const;

// where the icon and the label sit, measured from the button's centre
function snapshot(button: HTMLElement) {
  const frame = button.getBoundingClientRect();
  const centre = frame.left + frame.width / 2;
  const part = (element: HTMLElement | null) => {
    if (!element) return null;
    const rect = element.getBoundingClientRect();
    return { element, x: rect.left - centre, y: rect.top - frame.top, width: rect.width, height: rect.height };
  };
  return {
    width: frame.width,
    icon: part(button.querySelector<HTMLElement>(':scope > [aria-hidden]')),
    label: part(button.querySelector<HTMLElement>(':scope > :not([aria-hidden])')),
  };
}

const MOVE: KeyframeAnimationOptions = { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };

// Plays the change from `before` to what is on screen now: the pill resizes,
// what stayed slides over, what arrived grows in and what left fades out.
function morph(button: HTMLElement, before: ReturnType<typeof snapshot>) {
  const after = snapshot(button);
  const animations = [button.animate({ width: [`${before.width}px`, `${after.width}px`] }, MOVE)];
  const ghosts: HTMLElement[] = [];

  for (const key of ['icon', 'label'] as const) {
    const from = before[key];
    const to = after[key];
    if (from && to) {
      animations.push(to.element.animate({ translate: [`${from.x - to.x}px 0`, '0 0'] }, MOVE));
    } else if (to) {
      animations.push(to.element.animate({ opacity: [0, 1], scale: [0.6, 1] }, MOVE));
    } else if (from) {
      // React has already removed it, so a copy plays the way out
      const ghost = from.element.cloneNode(true) as HTMLElement;
      const origin = button.parentElement!.getBoundingClientRect();
      const frame = button.getBoundingClientRect();
      const style = getComputedStyle(button);
      Object.assign(ghost.style, {
        position: 'absolute',
        left: `${frame.left + frame.width / 2 + from.x - origin.left}px`,
        top: `${frame.top + from.y - origin.top}px`,
        width: `${from.width}px`,
        height: `${from.height}px`,
        margin: '0',
        font: style.font,
        color: style.color,
        pointerEvents: 'none',
      });
      button.parentElement!.append(ghost);
      ghosts.push(ghost);
      animations.push(ghost.animate({ opacity: [1, 0], scale: [1, 0.6] }, { ...MOVE, duration: 220, fill: 'forwards' }));
    }
  }

  return {
    finished: Promise.all(animations.map((animation) => animation.finished)),
    stop() {
      animations.forEach((animation) => animation.cancel());
      ghosts.forEach((ghost) => ghost.remove());
    },
  };
}

export default function PillButtonLab() {
  // px above and below the text; the text and icon stay the same size
  const [padding, setPadding] = useState(14);
  const [roundness, setRoundness] = useState(100);
  const [layout, setLayout] = useState<(typeof LAYOUTS)[number]['id']>('start');
  // null: the icon matches the radius
  const [picked, setPicked] = useState<(typeof ICONS)[number]['id'] | null>(null);
  const layoutName = useId();
  const [button, setButton] = useState<HTMLButtonElement | null>(null);
  const [moving, setMoving] = useState(false);
  const before = useRef<ReturnType<typeof snapshot> | null>(null);

  function changeLayout(next: (typeof LAYOUTS)[number]['id']) {
    if (button && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      before.current = snapshot(button);
      setMoving(true);
    }
    setLayout(next);
  }

  useLayoutEffect(() => {
    if (!button || !before.current) return;
    const change = morph(button, before.current);
    before.current = null;
    // a cancelled animation rejects; the one that replaced it reports instead
    change.finished.then(
      () => {
        change.stop();
        setMoving(false);
      },
      () => {},
    );
    return change.stop;
  }, [button, layout]);

  const matched = ICONS.find((icon) => roundness <= icon.upTo) ?? ICONS[ICONS.length - 1];
  const current = ICONS.find((icon) => icon.id === picked) ?? matched;

  return (
    <div className={styles.lab}>
      <div className={styles.body}>
        <div className={styles.preview}>
          <PillButton
            ref={setButton}
            className={styles.button}
            style={
              { '--py': `${padding}px`, '--pill-radius': `calc(var(--pill) * ${roundness / 100})` } as CSSProperties
            }
            icon={layout === 'text' ? undefined : <current.Icon />}
            iconPosition={layout === 'end' ? 'end' : 'start'}
            // without a label, the icon needs a name of its own
            aria-label={layout === 'icon' ? 'Approve' : undefined}
          >
            {layout === 'icon' ? null : 'Approve'}
          </PillButton>
          <PillButtonGuides
            button={button}
            concentric={roundness === 100 && current.id === 'circle'}
            hidden={moving}
          />
        </div>

        <div className={styles.panel}>
          <label className={styles.group}>
            <span className={styles.heading}>
              Vertical padding <output>{padding}px</output>
            </span>
            <input
              className={styles.range}
              type="range"
              min={6}
              max={28}
              value={padding}
              onChange={(event) => setPadding(Number(event.target.value))}
            />
          </label>

          <label className={styles.group}>
            <span className={styles.heading}>
              Corner radius <output>{roundness}%</output>
            </span>
            <input
              className={styles.range}
              type="range"
              min={0}
              max={100}
              value={roundness}
              onChange={(event) => setRoundness(Number(event.target.value))}
            />
          </label>

          <fieldset className={styles.group}>
            <legend className={styles.heading}>Layout</legend>
            <div className={styles.segments}>
              {LAYOUTS.map((option) => (
                <label key={option.id} className={styles.segment}>
                  <input
                    type="radio"
                    name={layoutName}
                    checked={layout === option.id}
                    onChange={() => changeLayout(option.id)}
                  />
                  <span>{option.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.group} disabled={layout === 'text'}>
            <legend className={styles.heading}>Icon style</legend>
            <div className={styles.icons}>
              {ICONS.map(({ id, name, Icon }) => (
                <button
                  key={id}
                  type="button"
                  className={styles.choice}
                  aria-pressed={current.id === id}
                  onClick={() => setPicked(id)}
                >
                  <Icon />
                  <span>{name}</span>
                </button>
              ))}
            </div>
            <label className={styles.match}>
              <input
                type="checkbox"
                checked={picked === null}
                onChange={(event) => setPicked(event.target.checked ? null : current.id)}
              />
              Match icon to radius
            </label>
          </fieldset>
        </div>
      </div>
    </div>
  );
}
