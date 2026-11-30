'use client';

// The pill button, with its size, radius, icon side and icon style left open to the visitor.
// The icon follows the radius until one is picked by hand.

import { useEffect, useId, useState, type CSSProperties } from 'react';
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

const SIDES = [
  { id: 'start', name: 'Left' },
  { id: 'end', name: 'Right' },
  { id: 'none', name: 'None' },
] as const;

const MIN_SIZE = 16;
const MAX_SIZE = 48;

export default function PillButtonLab() {
  const [size, setSize] = useState(28);
  const [preview, setPreview] = useState<HTMLDivElement | null>(null);
  // a narrow preview cannot hold the largest sizes
  const [maxSize, setMaxSize] = useState(MAX_SIZE);
  const [roundness, setRoundness] = useState(100);
  const [side, setSide] = useState<(typeof SIDES)[number]['id']>('start');
  // null: the icon matches the radius
  const [picked, setPicked] = useState<(typeof ICONS)[number]['id'] | null>(null);
  const sideName = useId();
  const [button, setButton] = useState<HTMLButtonElement | null>(null);

  const matched = ICONS.find((icon) => roundness <= icon.upTo) ?? ICONS[ICONS.length - 1];
  const current = ICONS.find((icon) => icon.id === picked) ?? matched;
  const fontSize = Math.min(size, maxSize);

  useEffect(() => {
    if (!preview) return;
    const resize = new ResizeObserver(() => {
      setMaxSize(Math.max(MIN_SIZE, Math.min(MAX_SIZE, Math.floor(preview.clientWidth / 10))));
    });
    resize.observe(preview);
    return () => resize.disconnect();
  }, [preview]);

  return (
    <div className={styles.lab}>
      <div className={styles.body}>
        <div ref={setPreview} className={styles.preview}>
          <PillButton
            ref={setButton}
            style={{ fontSize, '--pill-radius': `calc(var(--pill) * ${roundness / 100})` } as CSSProperties}
            icon={side === 'none' ? undefined : <current.Icon />}
            iconPosition={side === 'end' ? 'end' : 'start'}
          >
            Approve
          </PillButton>
          <PillButtonGuides button={button} concentric={roundness === 100 && current.id === 'circle'} />
        </div>

        <div className={styles.panel}>
          <label className={styles.group}>
            <span className={styles.heading}>
              {/* the icon is one line tall: 1.5 × the text size */}
              Size <output>{fontSize}px · icon {fontSize * 1.5}px</output>
            </span>
            <input
              className={styles.range}
              type="range"
              min={MIN_SIZE}
              max={maxSize}
              value={fontSize}
              onChange={(event) => setSize(Number(event.target.value))}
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
            <legend className={styles.heading}>Icon position</legend>
            <div className={styles.segments}>
              {SIDES.map((option) => (
                <label key={option.id} className={styles.segment}>
                  <input
                    type="radio"
                    name={sideName}
                    checked={side === option.id}
                    onChange={() => setSide(option.id)}
                  />
                  <span>{option.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.group} disabled={side === 'none'}>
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
