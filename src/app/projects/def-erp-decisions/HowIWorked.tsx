/** How I worked: the first week day by day, then the loop with the shop while building. */
import { ArrowRight, Lightbulb, MessageSquare, SquareCheck, SquareKanban } from 'lucide-react';
import styles from './Story.module.css';

const WEEK = [
  { day: 'Day 1', title: 'With the owner', body: 'Dug into the pain points and needs, and got a first picture of how the shop runs.' },
  { day: 'Day 2', title: 'Desk research', body: 'Studied both platforms with screenshots and AI, mapping 12 business domains.' },
  { day: 'Day 3', title: 'Preparation', body: 'Wrote the interview guide and sent the client my data request.' },
  { day: 'Day 4', title: 'Sales', body: 'Interviewed two salespeople and shadowed them to understand their workflow.' },
  { day: 'Day 5', title: 'Finance and warehouse', body: 'Half a day each: walked through invoicing, then the warehouse.' },
];

export function FirstWeek() {
  return (
    <ol className={styles.week}>
      {WEEK.map((item) => (
        <li key={item.day}>
          <p className={styles.day}>{item.day}</p>
          <p className={styles.dayTitle}>{item.title}</p>
          <p>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

const LOOP = [
  { Icon: SquareCheck, title: 'I finish a feature', body: 'Its Trello card moves to Testing.' },
  { Icon: SquareKanban, title: 'The shop sees the card', body: 'The people it concerns use the feature.' },
  { Icon: MessageSquare, title: 'They give suggestions', body: 'I discuss them with staff, often at the shop.' },
  { Icon: Lightbulb, title: 'New ideas join the board', body: 'They list new needs on Trello too.' },
];

export function BuildLoop() {
  return (
    <ol className={styles.loop}>
      {LOOP.map(({ Icon, title, body }, i) => (
        <li key={title}>
          <Icon aria-hidden="true" />
          <p className={styles.dayTitle}>{title}</p>
          <p>{body}</p>
          {i < LOOP.length - 1 && <ArrowRight className={styles.next} aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}
