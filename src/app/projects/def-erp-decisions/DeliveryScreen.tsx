/** An order's deliveries, each marked place told from what staff need there. */
import AnnotatedShot, { type Note } from '../procurement-agent-decisions/AnnotatedShot';

const DECISIONS: Note[] = [
  { title: 'Answer “has it gone?”', body: 'Staff see shipping and payment apart, at a glance.', box: [574, 71, 176, 34], side: 'top' },
  { title: 'Send the rest later', body: 'A new delivery carries only what is left.', box: [912, 296, 152, 44], side: 'right' },
  // the line leaves low on this block, clear of the note above it
  { title: 'See what is owed', body: 'Staff see what is waiting, and can still change it.', box: [292, 354, 772, 136], side: 'right', lineY: 476 },
  { title: 'Find any delivery', body: 'Pickup or courier, staff find its time and DDT on the order.', box: [292, 494, 772, 302], side: 'bottom' },
];

export default function DeliveryScreen() {
  return (
    <AnnotatedShot
      tour="delivery"
      src="/img/def-erp/story/order-deliveries.webp"
      alt="A partly shipped, paid order on its deliveries tab: items not shipped yet, a New delivery button, and two delivery notes, one for pickup and one by courier."
      notes={DECISIONS}
    />
  );
}
