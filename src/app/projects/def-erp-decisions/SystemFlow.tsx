/** How the design system works, from the written rules to the pages that use it. */
import { ArrowRight } from 'lucide-react';
import styles from './Story.module.css';

const LAYERS = [
  { title: 'UX.md', body: 'Who the users are and what they do. Every line tagged with its evidence.' },
  { title: 'index.css tokens', body: 'The single source of colour, radius, layers. Pages use semantic names only.' },
  { title: 'UI components', body: 'Buttons, fields, tags, tabs, tables. shadcn radix-lyra on those tokens.' },
  { title: 'Shared patterns', body: 'Document progress, filter bars, pagination: one version for every page.' },
  { title: 'Pages', body: 'Pages compose components. They never restyle them.' },
];

export default function SystemFlow() {
  return (
    <ol className={styles.layers}>
      {LAYERS.map((layer, i) => (
        <li key={layer.title}>
          <p className={styles.layerName}>{layer.title}</p>
          <p>{layer.body}</p>
          {i < LAYERS.length - 1 && <ArrowRight aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}
