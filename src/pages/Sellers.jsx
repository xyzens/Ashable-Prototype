import InquiryForm from '../components/InquiryForm.jsx';
import { Card, Cards, Intro, Section, Table } from '../components/ui.jsx';

const ONBOARD = { label: 'Start onboarding', to: '/sellers', target: 'onboarding' };

const ONBOARDING_ROWS = [
  [
    '1 · Set up your plant',
    'Entity and contact details, site and applicable licences, waste stream and available capacity.',
  ],
  [
    '2 · Register a lot',
    'Source, treatment steps, stock volume, grading, test reports, proposed use and limitations.',
  ],
  [
    '3 · Confirm listing and dispatch',
    'Pricing, lead time, delivery radius, chain-of-custody records and sign-off responsibilities.',
  ],
];

export default function Sellers() {
  return (
    <>
      <Intro
        eyebrow="02 / FOR PROCESSORS & PLANT OPERATORS"
        title="Find buyers for your next batch."
        lede="See demand from tenders, connect with pre-matched buyers, and plan offtake before material sits in stockpile."
        cta={ONBOARD}
        checklistTitle="LISTING CHECKLIST"
        checklist={[
          '01   Plant and treatment profile',
          '02   Batch testing and capacity',
          '03   Stock and lead times',
        ]}
      />

      <Section
        tone="sage"
        eyebrow="01 / WHY LIST"
        title="Plan production around buyer demand"
        intro="Match material to likely offtake before it sits in stockpile."
      >
        <Cards>
          <Card eyebrow="01 / VISIBILITY" title="Read demand earlier" min={159}>
            Tender extraction flags likely material, quantities and timing so you can prioritise
            suitable batches.
          </Card>
          <Card eyebrow="02 / MATCHING" title="Start with relevant buyers" min={159}>
            Compare project specifications against your grading, availability and delivery radius.
          </Card>
          <Card eyebrow="03 / OFFTAKE" title="Aim for less stockpile time" min={159}>
            Coordinate dispatch with buyer schedules. Matches are not guaranteed orders.
          </Card>
        </Cards>
      </Section>

      <Section
        eyebrow="02 / CERTIFICATES"
        title="From intake record to released batch"
        intro="Each certificate is tied to a batch and its use. The platform assembles the record; it does not issue lab results or engineer approvals."
      >
        <Cards>
          <Card eyebrow="01 / REGISTER" title="Create the batch" min={150}>
            Log source, treatment, date, inventory and proposed end use.
          </Card>
          <Card eyebrow="02 / VALIDATE" title="Attach test evidence" min={150}>
            Add independent lab reports and the engineer’s signed decision. Hold incomplete lots.
          </Card>
          <Card eyebrow="03 / DISPATCH" title="Share the record" min={150}>
            Link the release record and delivery documents to the buyer and destination.
          </Card>
        </Cards>
      </Section>

      <Section
        tone="sage"
        eyebrow="03 / FEES"
        title="Subscription plus a 3.5% transaction fee"
        intro="The subscription and transaction fee are separate. Confirm billing cadence, fee base, GST and exclusions in writing before onboarding."
      >
        <Cards>
          <Card eyebrow="ACCESS" title="Seller subscription" min={153}>
            For listing, matching and document management. Request the seller subscription quote.
          </Card>
          <Card eyebrow="TRANSACTIONS" title="3.5% fee" min={153}>
            Illustrative calculation: if the agreed fee base is S$10,000, the fee is S$350 before
            applicable taxes.
          </Card>
        </Cards>
      </Section>

      <Section
        eyebrow="04 / ONBOARDING"
        title="What to have ready"
        intro="Start with one representative batch and the documents that travel with it."
      >
        <Table
          label="Onboarding steps"
          columns={['Onboarding step', 'Information to share']}
          rows={ONBOARDING_ROWS}
          cols="277px 1fr"
        />
      </Section>

      <Section
        id="onboarding"
        tone="dark"
        eyebrow="ONBOARDING INQUIRY"
        title="Tell us what your plant produces"
        intro="Share your material stream and we’ll identify what documentation is needed for a first listing."
      >
        <InquiryForm
          idPrefix="onboarding"
          subject="Onboarding request: Commonwork"
          messageLabel="Plant and material stream"
          messagePlaceholder="Tell us your plant location, feedstock, processing method and typical output."
          submitLabel="Request onboarding"
        />
      </Section>
    </>
  );
}
