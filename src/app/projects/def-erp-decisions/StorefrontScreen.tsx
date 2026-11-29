/** The storefront builder, each marked place told from what staff need there. */
import AnnotatedShot, { type Note } from '../procurement-agent-decisions/AnnotatedShot';

const DECISIONS: Note[] = [
  { title: 'Try changes safely', body: 'Staff check the preview and save a draft. Buyers see nothing until Publish.', box: [1038, 33, 370, 52], side: 'top', endAtLine: true },
  { title: 'Add products without retyping', body: 'Staff search the product catalogue, so photos and prices come with each product.', box: [1082, 374, 332, 276], side: 'right' },
  { title: 'Build a page without design skills', body: 'Staff add ready-made modules and reorder them, with no layout to draw.', box: [278, 200, 230, 650], side: 'bottom' },
];

export default function StorefrontScreen() {
  return (
    <AnnotatedShot
      tour="storefront"
      src="/img/def-erp/story/storefront-builder.webp"
      alt="Storefront builder: ready-made modules on the left, a live phone preview in the middle, a product search filling a collection on the right, and Preview, Save draft and Publish on top."
      notes={DECISIONS}
    />
  );
}
