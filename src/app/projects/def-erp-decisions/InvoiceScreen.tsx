/** A new invoice, each marked place told from what finance needs there. */
import AnnotatedShot, { type Note } from '../procurement-agent-decisions/AnnotatedShot';

const DECISIONS: Note[] = [
  { title: 'Bill several orders at once', body: 'Finance picks a customer and puts their open orders on one invoice.', box: [108, 130, 886, 108], side: 'top' },
  { title: 'Match what was received', body: 'Finance types a total, and lines are picked in order until it is reached.', box: [1016, 130, 320, 120], side: 'right' },
  { title: 'Never bill twice', body: 'Finance sees what was billed before, and invoices only the rest.', box: [108, 691, 886, 46], side: 'right' },
  { title: 'Check before issuing', body: 'Finance previews the invoice first.', box: [1153, 808, 173, 48], side: 'bottom' },
];

export default function InvoiceScreen() {
  return (
    <AnnotatedShot
      tour="invoice"
      src="/img/def-erp/story/invoice-new.webp"
      alt="New invoice dialog: one customer with three open orders, their lines selected, an order marked as the remainder after an earlier invoice, the invoice total on the right and a Preview invoice button."
      notes={DECISIONS}
    />
  );
}
