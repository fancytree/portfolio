import type { Metadata } from 'next';
import { CaseKitBackButton as CaseStudyBackButton } from '../../components/CaseStudyBackButton';
import CaseStudyControls from '../../components/case-kit/CaseKitControls';
import wide from '../def-erp-kit/DefDecisions.module.css';
import { Compare } from './Compare';
import layout from './Compare.module.css';
import { CategoryFlow } from './CategoryFlow';
import { SiteMap } from './Diagrams';
import { ShadeCallouts } from './ShadeCallouts';
import { InBagTradeoff, ShadeTradeoff } from './ShadeTradeoff';
import { ResearchFlow } from './ResearchFlow';
import { SaveCases } from './SaveCases';
import { RestockFlow } from './RestockCallouts';
import { BuyAgainTradeoff, SavedTradeoff } from './SavedTradeoff';
import { FeedCards } from './FeedCards';
import { HomeCallouts } from './HomeCallouts';
import MiniProgramDemo from './MiniProgramDemo';
import MiniProgramTour from './MiniProgramTour';
import { TourMark } from '../procurement-agent-decisions/TourGuide';
import { DEF_MINI_REDESIGN_URL } from './demoUrl';
import {
  CaseChapter,
  CaseClose,
  CaseFigure,
  CaseHero,
  CaseKitPage,
  CaseKitSections,
  CaseProse,
  CaseSteps,
} from '../../components/case-kit/CaseKit';

export const metadata: Metadata = {
  title: 'DEF mini-program redesign | Mei Chai',
  description:
    'Redesigning a retail-style WeChat storefront for the merchants who actually buy from it, mostly by deciding what to take away.',
};

const navLabels = [
  '01 / The problem',
  '02 / Research',
  '03 / Structure',
  '04 / For you',
  '05 / Saved',
  '06 / Choosing',
  '07 / Wireframes',
  '08 / Design language',
  '09 / Try it',
  '10 / Where it stands',
];

export default function DefMiniProgramKitPage() {
  return (
    <div className={wide.widePage}>
    <CaseKitPage>
      <CaseStudyControls showProgress navLabels={navLabels} railTitle="DEF mini program" />
      <CaseKitSections>
        <div className="case-mobile-back"><CaseStudyBackButton /></div>
        <CaseHero
          eyebrow="Portfolio · B2B commerce redesign · 2026"
          title="DEF Beauty Supply: rebuilding a retail storefront for merchants"
          intro="I rebuilt DEF’s WeChat mini program around why merchants come back: what they already buy, and what is new in it."
          meta={[
            { label: 'Client', value: 'DEF Beauty Supply' },
            { label: 'Year', value: '2026' },
            { label: 'Role', value: 'Product design: problem, direction, decisions' },
            { label: 'Platform', value: 'WeChat mini program, mobile only' },
            { label: 'Status', value: 'Designed, awaiting development' },
            { label: 'AI tools', value: 'Claude, Codex' },
          ]}
          action={{ label: 'Try the clickable prototype', href: DEF_MINI_REDESIGN_URL }}
          tags={['B2B commerce', 'Mobile design', 'Design system', 'AI-assisted design']}
          glance={{
            items: [
              { label: 'Challenge', body: 'A wholesale business was running a consumer-style shop: every merchant saw every category and browsed to find what they buy again and again.' },
              { label: 'Insight', body: 'Merchants return for four things: new items from their brands, restocks, offers on what they buy, and reordering.' },
              { label: 'Solution', body: 'Home follows each merchant’s categories, search takes over browsing, and a Saved tab is built around coming back.' },
            ],
            deliverables: ['Research', 'Information architecture', 'Wireframes', 'Design system', 'Clickable prototype'],
          }}
        />
        <CaseChapter label="01 / The problem" title="Our buyers are businesses. The store treated them like shoppers.">
          <CaseProse><p>DEF sells to salons, barbers and nail studios. Its mini program was a <strong>generic shop template, bought off the shelf</strong> and made for shoppers, not for businesses. A hair salon will never buy nail polish, yet it saw every category. <a href="/projects/def-erp-decisions">My first rebuild kept that layout</a> to launch quickly.</p></CaseProse>
          <TourMark id="problem">
          <div className={layout.split}>
            <CaseFigure caption="Before · Home, the Categories tab and a product page, on demonstration data.">
              <Compare columns={3} label="Previous home, categories and product page" items={[
                { shot: 'before-home', name: 'Home' },
                { shot: 'before-catalog', name: 'Categories' },
                { shot: 'before-product', name: 'Product' },
              ]} />
            </CaseFigure>
            <CaseSteps items={[
              { title: 'Everyone sees everything', body: 'Eight categories with equal weight, though most of a merchant’s spend sits in one.' },
              { title: 'Finding means browsing', body: 'A whole tab for the category tree, started from the top on every visit.' },
              { title: 'No shortlist', body: 'No place for the exact products a business keeps buying.' },
              { title: 'One page shape for every product', body: 'A capacity button and a quantity bar: choosing the right item to order takes work.' },
            ]} />
          </div>
          </TourMark>
        </CaseChapter>

        <CaseChapter label="02 / Research" title="So what do merchants come for?">
          <ResearchFlow />
        </CaseChapter>

        <CaseChapter label="03 / Structure" title="Rebuild the structure around coming back.">
          <CaseProse><p>The old structure started from the catalogue. The new one starts from what a merchant already buys, and rests on <strong>four features</strong>.</p></CaseProse>
          <TourMark id="structure">
            <CaseFigure caption="Information architecture: four tabs, one job each.">
            <SiteMap />
            </CaseFigure>
          </TourMark>
          <CaseFigure caption="Four features that serve coming back.">
            <Compare label="Main features" items={[
              { shot: 'tab-saved-v2', name: 'Saved tab', why: 'Give merchants a reason to return.' },
              { shot: 'home', name: 'For you home', why: 'Help them start in their own trade.' },
              { shot: 'search', name: 'Search with categories', why: 'Let them search or browse their way.' },
              { shot: 'shade-sheet', name: 'One option sheet', why: 'Help them pick without losing their place.' },
            ]} />
          </CaseFigure>
        </CaseChapter>

        <CaseChapter label="04 / For you" title="Home follows each merchant’s categories.">
          <CaseProse><p>Products and merchants use <strong>one set of categories</strong>. Where the two overlap is what a merchant sees first, so the home tabs are their own instead of a fixed list.</p></CaseProse>
          <TourMark id="home">
            <CaseFigure caption="The new home: from a fixed category grid to tabs that belong to the merchant.">
            <HomeCallouts />
            </CaseFigure>
          </TourMark>
          <TourMark id="categories">
            <CaseFigure caption="A product reaches For you when it shares a category with the merchant. Switch merchants to compare.">
            <CategoryFlow />
            </CaseFigure>
          </TourMark>
          <CaseProse><p>Why so many card styles? <strong>Marketing needs differ</strong>: a new range, a set, a price break, a brand story and a tutorial each call for their own shape, so one feed can carry different campaigns. And merchants come back often, so <strong>changing styles keep the page fresh</strong> instead of a wall of identical product tiles. Aligned modules come first, so the variety stays out of the way of ordering.</p></CaseProse>
          <CaseFigure caption="The cards For you is built from, on demonstration data. The first version recommends by rules.">
            <FeedCards />
          </CaseFigure>
        </CaseChapter>

        <CaseChapter label="05 / Saved" title="Saved is for coming back, and stays off the buying path.">
          <CaseProse><p>Saved takes the Categories tab’s place, with three tabs of its own: <strong>Saved</strong>, <strong>Buy again</strong> and <strong>Restock</strong>. Each answers a reason to come back.</p></CaseProse>
          <CaseProse><p>Saved keeps <strong>one exact item (SKU)</strong>: with several SKUs the merchant picks which to save, and a single-SKU product saves on tap. Above the saved items sit two sections that give a reason to come back: <strong>Your ranges</strong> flags new shades in ranges they already buy, and <strong>On offer from what you buy</strong> shows deals on those same products.</p></CaseProse>
          <TourMark id="saved">
            <CaseFigure caption="Saved, on demonstration data.">
              <SavedTradeoff />
            </CaseFigure>
          </TourMark>
          <CaseProse><p>Saving is not why a merchant is on a product, so it <strong>stays off the buying path</strong>: the heart sits on product cards and the product header, never beside Add to Bag.</p></CaseProse>
          <TourMark id="heart">
            <CaseFigure caption="Saving, situation by situation, on demonstration data. A product shows a filled heart once any of its options is saved.">
              <SaveCases />
            </CaseFigure>
          </TourMark>
          <CaseProse><p><strong>Buy again</strong> lists what a merchant bought in the last three months, at today’s prices and stock, so a reorder starts from what they already know.</p></CaseProse>
          <TourMark id="again">
            <CaseFigure caption="Two ways to reorder, on demonstration data.">
              <BuyAgainTradeoff />
            </CaseFigure>
          </TourMark>
          <CaseProse><p><strong>Restock</strong> answers whether what a merchant needs is back. Merchants asked, so it starts earlier: <strong>a sold-out item</strong> and <strong>a product the store does not carry</strong> can both be registered.</p></CaseProse>
          <TourMark id="restock">
            <CaseFigure caption="From sold out to Restock. Notices and photos are not built yet.">
              <RestockFlow />
            </CaseFigure>
          </TourMark>
        </CaseChapter>

        <CaseChapter label="06 / Choosing" title="One shade at a time, with the running total in view.">
          <CaseProse><p>A gel polish can come in 120 shades, a hair colour in dozens. In six months of orders, <strong>59%</strong> of shade purchases took two or more shades of the same product, typically <strong>four</strong>. So a long range is listed in parts. Products with several SKUs also get one more step: after each add, a side panel shows what this product has put in the bag. Single-SKU products skip it.</p></CaseProse>
          <TourMark id="choosing">
            <CaseFigure caption="One range, one shade at a time, on demonstration data.">
            <ShadeCallouts />
            </CaseFigure>
          </TourMark>
          <CaseFigure caption="How I got there, on demonstration data.">
            <ShadeTradeoff />
          </CaseFigure>
          <TourMark id="inbag">
            <CaseFigure caption="Marking what is already in the bag, on demonstration data.">
            <InBagTradeoff />
            </CaseFigure>
          </TourMark>
          <CaseFigure caption="One sheet, shaped by the product’s attributes.">
            <Compare label="Sheets by attribute" items={[
              { shot: 'sheet-capacity', name: 'Capacity' },
              { shot: 'sheet-glove', name: 'Colour and size' },
              { shot: 'sheet-model', name: 'Model' },
              { shot: 'sheet-shade', name: 'Shade' },
            ]} />
          </CaseFigure>
        </CaseChapter>

        <CaseChapter label="07 / Wireframes" title="It started as wireframes of the whole journey.">
          <CaseFigure caption="Discover and choose.">
            <Compare label="Wireframes: discover and choose" items={[
              { shot: 'wf-home', name: 'Home' },
              { shot: 'wf-list', name: 'List' },
              { shot: 'wf-product', name: 'Product' },
              { shot: 'wf-shades', name: 'Shades' },
            ]} />
          </CaseFigure>
          <CaseFigure caption="Order and return.">
            <Compare label="Wireframes: order and return" items={[
              { shot: 'wf-bag', name: 'Bag' },
              { shot: 'wf-checkout', name: 'Checkout' },
              { shot: 'wf-saved', name: 'Saved' },
              { shot: 'wf-account', name: 'Account' },
            ]} />
          </CaseFigure>
        </CaseChapter>

        <CaseChapter label="08 / Design language" title="A quiet language, so the products carry the colour.">
          <CaseProse><p>Many categories and many brands of packaging clashed with a strong brand colour. I took Sephora as the reference and removed it: black, white and grey, with colour kept for products and state.</p></CaseProse>
          <CaseFigure caption="Two other directions, then four layouts of the chosen one, Editorial, which leaves the colour to the products.">
            <Compare label="Home exploration" items={[
              { shot: 'dir-studio', name: 'Bold studio', why: 'Red pulls eyes away from products.' },
              { shot: 'dir-supply', name: 'Pro supply', why: 'Small products are hard to judge.' },
              { shot: 'layout-cover', name: 'Editorial · Cover' },
              { shot: 'layout-index', name: 'Editorial · Index' },
              { shot: 'layout-lookbook', name: 'Editorial · Lookbook', chosen: true, why: 'Browse stories, shop clear prices.' },
              { shot: 'layout-column', name: 'Editorial · Column' },
            ]} />
          </CaseFigure>
          <TourMark id="language">
            <CaseFigure caption="The system: tokens, components and both themes.">
            <Compare label="Design system" items={[
              { shot: 'lang-foundations', name: 'Foundations' },
              { shot: 'lang-light', name: 'Components' },
              { shot: 'lang-dark', name: 'Dark' },
            ]} />
            </CaseFigure>
          </TourMark>
        </CaseChapter>

        <CaseChapter label="09 / Try it" title="Try the redesign.">
          <CaseProse><p>Six short tours play in turn. <strong>Move your pointer into the frame to take over.</strong> All data is for demonstration.</p></CaseProse>
          <TourMark id="try"><MiniProgramDemo /></TourMark>
        </CaseChapter>

        <CaseClose label="10 / Where it stands" title="Designed, not yet built.">
          <CaseProse><p>Awaiting development, so there are no results yet. Still open: where the expected arrival date comes from.</p></CaseProse>
          <CaseProse><p>I interviewed merchants and set the direction. Claude analysed the order data and drafted the requirements, screens, component code and this prototype; Codex made the product imagery; the brands are invented. The decisions are mine.</p></CaseProse>
        </CaseClose>
      </CaseKitSections>
      <MiniProgramTour />
    </CaseKitPage>
    </div>
  );
}
