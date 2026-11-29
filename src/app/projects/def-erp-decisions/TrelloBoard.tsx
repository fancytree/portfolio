/**
 * The shop's real board, with all of its columns named in English above a picture of
 * it. On a narrow screen the picture keeps its width and scrolls sideways.
 */
import Image from 'next/image';
import styles from './Story.module.css';

/** The board's columns, left to right. */
const COLUMNS = [
  { name: 'Requests', note: 'Staff add needs.' },
  { name: 'Declined', note: 'Not all get built.' },
  { name: 'Next release', note: 'Scheduled later.' },
  { name: 'To do', note: 'Picked for now.' },
  { name: 'In progress', note: 'Being built.' },
  { name: 'Ready for testing', note: 'Staff try it.' },
  { name: 'Failed testing', note: 'Back to be fixed.' },
  { name: 'Done', note: 'Passed.' },
];

export default function TrelloBoard() {
  return (
    <figure className={styles.board}>
      <ol className={styles.columns}>
        {COLUMNS.map((column) => (
          <li key={column.name}>
            <p>{column.name}</p>
            <p>{column.note}</p>
          </li>
        ))}
      </ol>
      <div className="case-diagram-scroll" tabIndex={0} role="region" aria-label="The shop’s Trello board; scroll horizontally on small screens">
        <div className={styles.boardSheet} data-case-visual>
          <Image src="/img/def-erp/story/trello-board.webp" width={1984} height={1029} sizes="(min-width: 900px) 1200px, 960px" alt="The Beauty DEF Trello board, in Chinese: its columns for requests, declined requests, the next release, to do, in progress and ready for testing, each with cards." />
        </div>
      </div>
      <figcaption>The board I shared with the shop, with 247 cards in all.</figcaption>
    </figure>
  );
}
