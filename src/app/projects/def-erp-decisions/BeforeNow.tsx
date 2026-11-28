/** Where each opening problem started, beside what happens now. */
import styles from './Story.module.css';

/** The five problems the case opened with. */
const RESULTS = [
  { area: 'Products', before: 'Maintained twice, and never in sync.', now: 'Maintained once, in the ERP. The mini-program reads the same record.' },
  { area: 'Sales', before: 'Orders arrived by chat, with no way to manage them.', now: 'All three ways to buy end in one sales order, with a status.' },
  { area: 'Purchasing', before: 'Recorded only when goods arrived.', now: 'The whole purchase flow runs in the system.' },
  { area: 'Invoicing', before: 'Could not be done from orders.', now: 'Invoices come from orders, and several can share one.' },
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
