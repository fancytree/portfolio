/**
 * The DEF ERP case the homepage opens; the first version stays at /projects/def-erp-kit.
 * Told in design order: problem, research, solution, information architecture, then the
 * sales flow in depth. Every other flow sits in the appendix, closed by default.
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseKitBackButton as CaseStudyBackButton } from '../../components/CaseStudyBackButton';
import CaseStudyControls from '../../components/case-kit/CaseKitControls';
import {
  CaseChapter,
  CaseEvidenceThumbs,
  CaseFigure,
  CaseHero,
  CaseKitPage,
  CaseKitSections,
  CaseProse,
  CasePullquote,
  CaseStats,
} from '../../components/case-kit/CaseKit';
import { DecisionCards } from '../procurement-agent-kit/DecisionCards';
import Appendix from '../procurement-agent-decisions/Appendix';
import FragmentedOperationsDiagram from '../def-erp-kit/FragmentedOperationsDiagram';
import UnifiedOperationsDiagram from '../def-erp-kit/UnifiedOperationsDiagram';
import { InformationArchitecture } from './Story';
import SalesScreen from './SalesScreen';
import SalesSearch from './SalesSearch';
import StorefrontScreen from './StorefrontScreen';
import DeliveryScreen from './DeliveryScreen';
import InvoiceScreen from './InvoiceScreen';
import BeforeNow from './BeforeNow';
import TrelloBoard from './TrelloBoard';
import SystemFlow from './SystemFlow';
import { BuildLoop, FirstWeek } from './HowIWorked';
import ResearchProcess from './ResearchProcess';
import FirstVersionFlow from '../procurement-agent-decisions/FirstVersionFlow';
import TryDemo from './TryDemo';
import ErpTour from './ErpTour';
import { TourMark } from '../procurement-agent-decisions/TourGuide';
import SalesFlow from './SalesFlow';
import BeforeAfterSlider from '../def-erp-kit/BeforeAfterSlider';
import DashboardLiveDemo from '../def-erp-kit/DashboardLiveDemo';
import DesignSystemShowcase from '../def-erp-kit/DesignSystemShowcase';
import MiniProgramScreens from '../def-erp-kit/MiniProgramScreens';
import wide from '../def-erp-kit/DefDecisions.module.css';
import { InvoicingLiveDemo, PurchasingLiveDemo, SalesOrderLiveDemo, StorefrontBuilderLiveDemo } from '../def-erp-kit/ErpLiveDemo';
import { CaseCrossLink, InvoiceCadence, RoleBoards } from '../def-erp-kit/DefDecisions';
import { miniProgramDecisions } from '../def-erp-kit/decisions';

export const metadata: Metadata = {
  title: 'ERP-like Platform for a Beauty Wholesaler | Mei Chai',
  description:
    'How I rebuilt a beauty wholesaler’s business on one platform so customers can order on their own: problem, research, architecture, and the sales flow.',
  robots: { index: false, follow: false },
};

const navLabels = [
  '01 / The problem',
  '02 / Research',
  '03 / Solution',
  '04 / Architecture',
  '05 / Design system',
  '06 / Building',
  '07 / Sales',
  '08 / Sales · Screen',
  '09 / Sales · Search',
  '10 / Sales · Deliver',
  '11 / Sales · Get paid',
  '12 / Mini-program',
  '13 / Results',
  '14 / Appendix',
];

export default function DefErpDecisionsPage() {
  return (
    <div className={wide.widePage}>
      <CaseKitPage>
        <CaseStudyControls showProgress navLabels={navLabels} railKicker="Case study" railTitle="DEF Beauty Platform" />
        <CaseKitSections>
          <div className="case-mobile-back"><CaseStudyBackButton /></div>
          <CaseHero
            eyebrow="Portfolio · Enterprise UX · 2026"
            title="One source of truth, so customers can order on their own"
            intro="I designed and built an ERP-like platform for a beauty wholesaler in Italy: the storefront, sales, stock, purchasing, and invoicing, all reading the same data."
            meta={[
              { label: 'Client', value: 'DEF Beauty Supply · Italy' },
              { label: 'Year', value: '2026' },
              { label: 'Role', value: 'Product design & implementation' },
              { label: 'Duration', value: '4 months' },
              { label: 'Status', value: 'Live' },
            ]}
            tags={['Enterprise UX', 'Systems design', 'B2B commerce']}
            glance={{
              items: [
                { label: 'Challenge', body: 'Products were maintained twice, in a showcase mini-program and an old inventory system that could not sync. Orders went through chat, and staff connected it all by hand.' },
                { label: 'Solution', body: 'A new platform behind the mini-program, the counter and every back-office role, with one set of records from order to invoice.' },
                { label: 'Outcome', body: 'A month after launch, 86% of orders were placed by customers themselves. Orders enter the platform directly, and sales can focus on customers.' },
              ],
              deliverables: ['Research', 'Information architecture', 'Sales workflow', 'Design system', 'Working product'],
            }}
          />

          <CaseChapter label="01 / The problem" title="Data and daily work were scattered, and people connected them by hand.">
            <CaseProse>
              <p>DEF Beauty Supply sells professional beauty products to salons in Italy. It ran on two tools it could not connect: a WeChat mini-program that showcased products, and an old inventory system that held the real data. The gaps ran through the whole business.</p>
              <ul>
                <li><strong>Products</strong> were maintained twice and never in sync.</li>
                <li><strong>Sales</strong> orders arrived by chat, with no way to manage them.</li>
                <li><strong>Purchasing</strong> was recorded only when goods arrived.</li>
                <li><strong>Invoicing</strong> could not be done from orders.</li>
                <li><strong>The counter</strong> depended on the old system as its till.</li>
              </ul>
            </CaseProse>
            <TourMark id="problem">
              <CaseFigure caption="Before · Stock did not sync between the mini-program and the inventory system. Dashed arrows are manual handoffs.">
                <FragmentedOperationsDiagram />
              </CaseFigure>
            </TourMark>
          </CaseChapter>

          <CaseChapter label="02 / Research" title="One week to understand the shop before designing.">
            <TourMark id="research">
              <FirstWeek />
            </TourMark>
            <CaseProse><p>I also analysed <strong>the old inventory system’s operation log</strong>, 11,489 actions from March to June 2026, <strong>with AI</strong>, and <strong>checked every finding</strong> against what people actually said.</p></CaseProse>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--case-grid-column-min)),1fr))] gap-[var(--case-space-24)]">
              <CaseFigure caption="Interview scripts with handwritten notes.">
                <Image src="/img/def-erp/research-annotated-interviews.webp" alt="Printed interview scripts spread across a desk, with handwritten notes and annotations in blue ink." width={506} height={380} sizes="(min-width: 768px) 50vw, 100vw" />
              </CaseFigure>
              <CaseFigure caption="Recordings and transcripts for cross-role analysis.">
                <Image src="/img/def-erp/research-recordings-transcripts.webp" alt="Audio recordings and text transcripts labelled by warehouse, management, finance, and sales roles." width={823} height={380} sizes="(min-width: 768px) 50vw, 100vw" />
              </CaseFigure>
            </div>
          </CaseChapter>

          <CaseChapter label="03 / Solution" title="Build a new platform, and let everything read from it.">
            <CaseProse><p>The old tools were bought off the shelf, so they could not be changed or connected. I <strong>built a new platform</strong> and moved every channel and team onto it: <strong>one source of truth</strong>, from the mini-program to the invoice.</p></CaseProse>
            <TourMark id="solution">
              <CaseFigure caption="Shop counter, mini-program and sales-assisted orders write to the same records, through fulfilment and invoicing.">
                <UnifiedOperationsDiagram />
              </CaseFigure>
            </TourMark>
          </CaseChapter>

          <CaseChapter label="04 / Architecture" title="One platform, arranged around the work of each team.">
            <CaseProse><p>Almost every area was rebuilt or made new. <strong>Sales</strong> is the path every order takes, so the rest of this case follows it.</p></CaseProse>
            <TourMark id="architecture">
              <CaseFigure caption="The product’s navigation. Highlighted: the flow told below. The other areas are in the appendix.">
                <InformationArchitecture />
              </CaseFigure>
            </TourMark>
          </CaseChapter>

          <CaseChapter label="05 / Design system" title="One set of rules for every screen.">
            <CaseProse><p>Written rules plus reusable components gave <strong>design and the coding agent one reference</strong>. Change the library once, and every page that uses it follows.</p></CaseProse>
            <TourMark id="system">
              <SystemFlow />
            </TourMark>
            <DesignSystemShowcase />
          </CaseChapter>

          <CaseChapter label="06 / Building" title="I built it with the shop, one card at a time.">
            <CaseProse><p>While developing, I was <strong>back at the shop at least 1–2 days a week</strong>, watching them test and discussing what they needed. Once the structure was in place, <strong>every finished feature went onto Trello</strong>, where the board grew to <strong>247 cards</strong>.</p></CaseProse>
            <TourMark id="building">
              <TrelloBoard />
            </TourMark>
            <BuildLoop />
          </CaseChapter>

          <CaseChapter label="07 / Sales" title="Sales is the main line of the platform.">
            <CaseProse><p><strong>Every order runs through it</strong>, so before designing it I needed to know the sales workflow. Customers buy <strong>at the counter, in a WeChat chat, or in the mini-program</strong>, and every way ends in <strong>the same sales order</strong>.</p></CaseProse>
            <TourMark id="flow">
              <CaseFigure caption="Who does what, from order to delivery. Choose a way to buy.">
                <SalesFlow />
              </CaseFigure>
            </TourMark>
          </CaseChapter>

          <CaseChapter label="08 / Sales · Screen" title="The screen follows the order of a sale.">
            <CaseProse><p>Counter and WeChat orders share <strong>one screen</strong>. Each choice on it answers something in the sales workflow.</p></CaseProse>
            <SalesScreen />
            <TryDemo label="Try the sales screen">
              <SalesOrderLiveDemo steps={[0, 1]} />
            </TryDemo>
          </CaseChapter>

          <CaseChapter label="09 / Sales · Search" title="Search has to be as fast as scanning.">
            <CaseProse><p>In the store, sales mostly scan, though <strong>large items are awkward to scan</strong> and need a search. When customers order by chat, <strong>sales place the order for them</strong>, often with nothing to scan. So they need to <strong>find the right product quickly</strong>, and I put a lot of design work into search.</p></CaseProse>
            <SalesSearch />
          </CaseChapter>

          <CaseChapter label="10 / Sales · Deliver" title="The order stays open to change while goods leave in batches.">
            <CasePullquote>Often a customer is still adding items <strong>right up to the second before loading</strong>. The system only gets in the way.</CasePullquote>
            <p className="m-0 text-[13px] leading-[1.5] text-[#686868]">Sales interview, May 2026, translated from the transcript.</p>
            <CaseProse><p>So an order is not locked after approval. <strong>It can ship in several deliveries</strong>, each with its own DDT.</p></CaseProse>
            <DeliveryScreen />
            <TryDemo label="Try the order screen">
              <SalesOrderLiveDemo steps={[2, 3]} />
            </TryDemo>
          </CaseChapter>

          <CaseChapter label="11 / Sales · Get paid" title="Invoices follow the payments, not the moment an order closes.">
            <CaseProse><p>Sales wanted to invoice as soon as an order closed. Finance saw that <strong>business customers pay in batches</strong>, then ask for an invoice.</p></CaseProse>
            <TourMark id="cadence">
              <CaseFigure caption="Sales and finance invoice at different moments. Both cadences work.">
                <InvoiceCadence />
              </CaseFigure>
            </TourMark>
            <InvoiceScreen />
            <TryDemo label="Try invoicing">
              <InvoicingLiveDemo />
            </TryDemo>
          </CaseChapter>

          <CaseChapter label="12 / Mini-program" title="Staff run the storefront from this platform.">
            <CaseProse><p>Buyers order on their own in the mini-program. <strong>What they see there, staff manage in the same system.</strong></p></CaseProse>
            <StorefrontScreen />
            <CaseProse><p><strong>Trade-off: no free-form page editor.</strong> Staff aren’t designers, and a broken page would reach every buyer. The cost is that each new kind of module needs development.</p></CaseProse>
            <TryDemo label="Try the storefront builder">
              <StorefrontBuilderLiveDemo />
            </TryDemo>
          </CaseChapter>

          <CaseChapter label="13 / Results" title="Customers now place most orders themselves.">
            <TourMark id="results">
              <CaseStats items={[
                { value: '86%', label: 'Orders placed by customers themselves · one-week sample, a month after launch' },
                { value: '5 → 3', label: 'Steps in the wholesale ordering flow' },
                { value: '~40', label: 'Orders a day keyed in by hand before launch (log median); they now arrive without re-entry' },
              ]} />
            </TourMark>
            <TourMark id="before-now">
              <BeforeNow />
            </TourMark>
            <CaseProse>
              <p><strong>What I take with me:</strong> shared records need clear handoffs, or information stops being useful between roles.</p>
            </CaseProse>
          </CaseChapter>

          <CaseChapter label="14 / Appendix" title="The rest of the platform.">
            <Appendix title="Purchasing">
              <CaseProse><p><strong>The whole purchase flow now runs in the system</strong>, so a buyer can track every order from start to finish.</p></CaseProse>
              <CaseEvidenceThumbs label="Original documents from the old workflow" enlarge={false} items={[
                { src: '/img/procurement-agent/evidence/legacy-excel-order.webp', title: '1 · Excel order', alt: 'An Excel purchase order listing article numbers and piece counts in separate columns by product line.', width: 1368, height: 1020 },
                { src: '/img/procurement-agent/evidence/supplier-confirmation-pdf.webp', title: '2 · Supplier confirmation PDF', alt: 'A three-page supplier confirmation PDF listing item codes, quantities, and prices, with identifying details masked.', width: 1120, height: 960 },
                { src: '/img/procurement-agent/evidence/ddt-stack-paper.webp', title: '3 · Months of paper documents', alt: 'Stacks of printed receiving documents, bundled and labelled by month.', width: 2400, height: 1800 },
                { src: '/img/procurement-agent/evidence/ddt-lines-checked.webp', title: '4 · Checked line by line', alt: 'A supplier document with ticked items, highlighted quantities, and handwritten corrections.', width: 1400, height: 996 },
                { src: '/img/procurement-agent/evidence/legacy-receiving-entry.webp', title: '5 · Add products one by one', alt: 'Legacy purchase receiving screen: a product search dialog beside the list of products added one at a time.', width: 2000, height: 1140, badge: 'Only record in the system' },
              ]} caption="The old workflow, from Excel order to manual receiving. Identifying details are masked." />
              <CaseFigure caption="Now · One purchase record. AI compares the documents; the buyer judges.">
                <FirstVersionFlow />
              </CaseFigure>
              <CaseCrossLink href="/projects/procurement-agent-decisions" kicker="Where purchasing went next" title="AI Procurement Agent" />
              <PurchasingLiveDemo />
            </Appendix>
            <Appendix title="Role dashboards">
              <CaseProse><p>One page for every login became four views on one shell. Each shows <strong>the work waiting on that role</strong> beside the numbers it checks most.</p></CaseProse>
              <CaseFigure caption="What each dashboard is built around.">
                <RoleBoards />
              </CaseFigure>
              <BeforeAfterSlider
                beforeSrc="/img/def-erp/legacy-miniprogram-dashboard-crop.png"
                beforeAlt="Legacy ordering system Dashboard: one undifferentiated view mixing sales KPIs, pending approvals, and promotional panels for every user."
                beforeLabel="Before"
                afterSrc="/img/def-erp/story/dashboard.webp"
                afterAlt="New Admin dashboard: metric cards with trend lines, quick actions, net sales against the previous period, and what is waiting on each team."
                afterLabel="After"
                aspectRatio={1.6}
              />
              <DashboardLiveDemo />
            </Appendix>
            <Appendix title="The buyer’s side of the mini-program">
              <CaseCrossLink href="/projects/def-miniprogram-kit" kicker="The next version, redesigned for merchants" title="DEF mini-program redesign" />
              <DecisionCards items={miniProgramDecisions} start={1} />
              <MiniProgramScreens screens={[
                { id: 'catalog', caption: 'Catalog — browse products by category.' },
                { id: 'product', caption: 'Product — capacity, customer price, and product details.' },
                { id: 'cart', caption: 'Cart — quantities and VAT-inclusive totals.' },
                { id: 'order', caption: 'Order details — payment, dispatch, and tracking.' },
              ]} />
              <MiniProgramScreens screens={[
                { id: 'home', caption: 'Home — curated categories and salon products.' },
                { id: 'signin', caption: 'Sign in — customer access and account benefits.' },
                { id: 'account', caption: 'Account — customer balances and order progress.' },
                { id: 'bind', caption: 'Link account — pair the mini-program with a customer record.' },
              ]} />
            </Appendix>
            <Appendix title="Research and principles">
              <ResearchProcess />
            </Appendix>
          </CaseChapter>
        </CaseKitSections>
        <ErpTour />
      </CaseKitPage>
    </div>
  );
}
