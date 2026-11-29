/**
 * The sales search step by step, each beside the screen it shaped, or beside typed
 * examples where the demo has nothing to show. The examples follow the product's own
 * matching rules.
 */
import Image from 'next/image';
import { ArrowRight, Search } from 'lucide-react';
import styles from './Story.module.css';

type Shot = { src: string; width: number; height: number; alt: string };
type Example = { typed: string; found: string; how: string };
type Step = { title: string; body: string; tour?: string } & ({ shot: Shot } | { examples: Example[] });

const STEPS: Step[] = [
  {
    title: 'Type what they remember',
    tour: 'search-remember',
    body: 'Sales may recall a name, a brand or a code. One box takes all of them, and the brand leads each result.',
    shot: {
      src: '/img/def-erp/story/search-1-brand.webp', width: 1344, height: 380,
      alt: 'Searching the brand OPI: a single item with its price and stock, and a product with four shades, each led by the brand.',
    },
  },
  {
    title: 'Forgive loose typing',
    tour: 'search-loose',
    body: 'Sales type quickly and from memory, so a search does not need to be exact.',
    examples: [
      { typed: 'opi red', found: 'OPI Nail Lacquer · Big Apple Red', how: 'Words match across brand, name and shade' },
      { typed: 'OPINLN25', found: 'OPI-NL-N25', how: 'Punctuation in codes can be left out' },
      { typed: 'olaplx', found: 'Olaplex', how: 'One typo is forgiven' },
    ],
  },
  {
    title: 'Type Chinese by its initials',
    tour: 'search-pinyin',
    body: 'Typing a Chinese product name takes time, so sales can type its pinyin, or only the first letters.',
    examples: [
      { typed: 'jgj', found: '建构胶 (builder gel)', how: 'First letter of each character' },
      { typed: 'jiangou', found: '建构胶 (builder gel)', how: 'Part of the full pinyin' },
    ],
  },
  {
    title: 'Take a whole series',
    tour: 'search-series',
    body: 'A buyer may take dozens of shades, so sales open the product, tick them and add once.',
    shot: {
      src: '/img/def-erp/story/search-2-series.webp', width: 1344, height: 686,
      alt: 'The nail lacquer product opened on its four shades with their stock, three ticked and ready to add.',
    },
  },
  {
    title: 'Or land on one item',
    tour: 'search-item',
    body: 'When what sales type points to one shade, that SKU shows alone, with nothing to open.',
    shot: {
      src: '/img/def-erp/story/search-3-n25.webp', width: 1344, height: 256,
      alt: 'Searching OPI N25: only the matching shade, with its product code ON25, price and stock.',
    },
  },
];

export default function SalesSearch() {
  return (
    <ol className={styles.steps}>
      {STEPS.map((step, i) => (
        <li key={step.title} data-mei-tour={step.tour}>
          <div>
            <p className={styles.stepNumber}>{i + 1}</p>
            <p className={styles.need}>{step.title}</p>
            <p>{step.body}</p>
          </div>
          {'shot' in step ? (
            <Image {...step.shot} sizes="(min-width: 900px) 740px, 100vw" alt={step.shot.alt} />
          ) : (
            <ul className={styles.examples}>
              {step.examples.map((example) => (
                <li key={example.typed}>
                  <span className={styles.typed}><Search size={16} aria-hidden="true" />{example.typed}</span>
                  <ArrowRight size={16} aria-label="finds" />
                  <span className={styles.found}><strong>{example.found}</strong><small>{example.how}</small></span>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
