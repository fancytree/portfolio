/** Where each opening problem started, beside what happens now. */
import styles from './Story.module.css';

/** The problems the case opened with, and what each team reports now. */
const RESULTS = [
  { area: 'Products', before: 'Maintained twice, and never in sync.', now: 'Maintained once, in this platform. The mini-program reads the same record.' },
  { area: 'Sales', before: 'Orders arrived by chat, with no way to manage them, and two systems to keep in step.', now: 'All three ways to buy end in one sales order, with a status. With no re-typing, sales have more energy for customers and selling.' },
  { area: 'Warehouse', before: 'Goods were asked for over a walkie-talkie, with no record.', now: 'The warehouse sees in time what has to be moved.' },
  { area: 'Purchasing', before: 'Recorded only when goods arrived.', now: 'The whole purchase flow runs in the system, and can be tracked.' },
  { area: 'Invoicing', before: 'Could not be done from orders.', now: 'Invoices come from orders, several can share one, and they export in the format the invoicing system imports.' },
  { area: 'The counter', before: 'Depended on the old system as its till.', now: 'The counter sells on the same sales screen.' },
];

export default function BeforeNow() {
  return (
    <table className={styles.beforeNow}>
      <thead>
        <tr><th scope="col">Area</th><th scope="col">Before</th><th scope="col">Now</th></tr>
      </thead>
      <tbody>
        {RESULTS.map((row) => (
          <tr key={row.area}>
            <th scope="row">{row.area}</th>
            <td data-label="Before">{row.before}</td>
            <td data-label="Now">{row.now}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
