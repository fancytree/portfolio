/** How the research was done, one step at a time, each with what it was done with. */
import Image from 'next/image';
import { LogRoleLoad } from '../def-erp-kit/DefDecisions';
import styles from './Story.module.css';

const photo = (src: string, width: number, height: number, alt: string) => (
  <Image src={src} width={width} height={height} sizes="(min-width: 900px) 460px, 100vw" alt={alt} />
);

const STEPS = [
  {
    title: 'Went through both systems',
    body: 'Screen by screen, to see what each one held and where work was done twice.',
    shown: (
      <div className={styles.pair}>
        {photo('/img/def-erp/legacy-miniprogram-dashboard-crop.png', 1556, 971, 'The old mini-program backend’s dashboard.')}
        {photo('/img/procurement-agent/evidence/legacy-receiving-entry.webp', 2000, 1140, 'The old inventory system’s receiving screen, with products added one at a time.')}
      </div>
    ),
  },
  {
    title: 'Observed and interviewed each role',
    body: 'I watched their daily workflow, then interviewed each role with a prepared script and notes. I kept the audio and transcripts to compare what each one said.',
    shown: (
      <div className={styles.interviews}>
        {photo('/img/def-erp/research-annotated-interviews.webp', 506, 380, 'Printed interview scripts spread across a desk, with handwritten notes in blue ink.')}
        {photo('/img/def-erp/research-recordings-transcripts.webp', 823, 380, 'Audio recordings and text transcripts named by role: warehouse, manager, finance, and sales.')}
      </div>
    ),
  },
  {
    title: 'Read the operation log with AI',
    body: 'It showed who really did what: most work ran under one shared counter login.',
    shown: <LogRoleLoad />,
  },
];

const PRINCIPLES = [
  'Enter once, reuse everywhere',
  'Automate the routine, keep exceptions human',
  'Built to balance, not just to be fast',
  'The counter has a queue',
  'AI fills the field; people decide',
];

export default function ResearchProcess() {
  return (
    <>
      <ol className={styles.steps}>
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <div>
              <p className={styles.stepNumber}>{i + 1}</p>
              <p className={styles.need}>{step.title}</p>
              <p>{step.body}</p>
            </div>
            <div className={styles.shown}>{step.shown}</div>
          </li>
        ))}
      </ol>
      <p className={styles.feedback}>
        It is an internal product, so <strong>I could get users’ feedback quickly</strong> while designing it.
      </p>
      <div className={styles.principles}>
        <p>What came out: five principles</p>
        <ul>{PRINCIPLES.map((principle) => <li key={principle}>{principle}</li>)}</ul>
      </div>
    </>
  );
}
