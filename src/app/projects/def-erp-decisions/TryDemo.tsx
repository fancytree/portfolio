'use client';

/** A button that opens the guided demo underneath it. The demo loads only once opened. */
import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { CaseButton } from '../../components/case-kit/CaseButton';
import styles from './Story.module.css';

export default function TryDemo({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div>
        <CaseButton variant="primary" arrow="none" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close the demo' : label}
          <ChevronDown className={styles.chevron} aria-hidden="true" />
        </CaseButton>
      </div>
      {open ? children : null}
    </>
  );
}
