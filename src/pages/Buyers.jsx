import InquiryForm from '../components/InquiryForm.jsx';
import { Card, Cards, Intro, Section, SourceLink, Table } from '../components/ui.jsx';

const DEMO = { label: 'Request a demo', to: '/buyers', target: 'demo' };

const CATALOGUE_COLS = ['Batch / material', 'Grading', 'Strength evidence', 'Leaching results', 'Availability'];
const CATALOGUE_ROWS = [
  [
    'RS-EX01 · Recycled sand',
    '0–4 mm (example)',
    'Trial-mix strength report not supplied',
    'Lab report pending; no pass claim',
    'Sample only · not bookable',
  ],
  [
    'RA-EX02 · Recycled aggregate',
    '4–20 mm (example)',
    'Crushing value report not supplied',
    'Lab report pending; no pass claim',
    'Sample only · not bookable',
  ],
];

const EVIDENCE_ROWS = [
  ['Embodied-carbon basis', 'kg CO₂e per tonne · A1–A3 separate from A4 transport'],
  ['EPD reference and factor', 'Not provided · no carbon-reduction claim'],
  ['Green Mark submission', 'Evidence pack for project assessor review · not a certification'],
];

const PRICE_ROWS = [
  [
    'Recycled sand',
    'Request a quote',
    'Confirmed batch price plus transport, testing and documentation as applicable.',
  ],
  ['Virgin sand', 'Quote required', 'Ask your supplier for a like-for-like delivered quote.'],
  [
    'Concreting sand benchmark',
    'S$26.97',
    'Singapore market reference, Q1 2026. Not a virgin-only price or a delivered quote.',
  ],
];

export default function Buyers() {
  return (
    <>
      <Intro
        eyebrow="01 / FOR CONTRACTORS & DEVELOPERS"
        title="Buy to the spec, not the label."
        lede="Review recycled sand and aggregate by batch. Compare delivered pricing and see the testing evidence before you commit."
        cta={DEMO}
        checklistTitle="PROCUREMENT CHECKLIST"
        checklist={[
          '01   Grading and performance',
          '02   Leaching reports',
          '03   Availability and delivery',
        ]}
      />

      <Section
        tone="sage"
        eyebrow="01 / MATERIAL CATALOGUE"
        title="Compare batches by specification"
        intro="Illustrative catalogue entries. They are not listings, lab results or stock commitments."
      >
        <Table
          label="Illustrative material catalogue"
          columns={CATALOGUE_COLS}
          rows={CATALOGUE_ROWS}
          cols="226px 156px 208px 208px 1fr"
        />
      </Section>

      <Section
        eyebrow="02 / GREEN MARK & EMBODIED CARBON"
        title="What’s in the evidence pack?"
        intro="Use the pack to support your project team’s assessment. It is not a Green Mark award or a product EPD."
      >
        <Cards>
          <Card eyebrow="01 / BATCH" title="Material and delivery evidence" min={156}>
            Batch ID, source, treatment, grading, relevant performance and leaching reports,
            engineer review and delivery records.
          </Card>
          <Card eyebrow="02 / CARBON" title="Embodied-carbon inputs" min={156}>
            Quantity, declared unit, EPD or verified factor where available, source/version, system
            boundary, delivery assumptions and data gaps.
          </Card>
        </Cards>
        <Table
          label="Sample evidence pack for RS-EX01"
          columns={['Sample pack · RS-EX01', 'Example entry']}
          rows={EVIDENCE_ROWS}
          cols="240px 1fr"
        />
        <div>
          <SourceLink href="https://www1.bca.gov.sg/sustainability/greenmark/">
            Reference: BCA · Green Mark Certification Scheme
          </SourceLink>
        </div>
      </Section>

      <Section
        tone="sage"
        eyebrow="03 / PRICE COMPARISON"
        title="Compare the delivered cost per tonne"
        intro="Use the same grade, delivery location, load size, dates and tax basis for both quotes."
      >
        <Table
          label="Price comparison"
          columns={['Material', 'Price per tonne', 'Basis']}
          rows={PRICE_ROWS}
          cols="277px 200px 1fr"
        />
        <div>
          <SourceLink href="https://www.asiainfrasolutions.com/wp-content/uploads/2026/08/AIS_Construction_Cost_Review_202607-1.pdf">
            Source: Asia Infrastructure Solutions · Construction Cost Review, Q1 2026 (BCA data)
          </SourceLink>
        </div>
      </Section>

      <Section
        eyebrow="04 / SUBSCRIPTIONS"
        title="Choose how your team buys"
        intro="Proposed tiers. Confirm billing period and subscription inclusions during the demo."
      >
        <Cards>
          <Card eyebrow="PROJECT ENQUIRY" title="Single-project quote" min={148}>
            Share the spec to receive a tailored material and delivery quote.
          </Card>
          <Card eyebrow="PROCUREMENT PLAN" title="S$3.5k equivalent" min={148}>
            For repeat sourcing, batch comparisons and evidence packs. Billing period to be
            confirmed.
          </Card>
          <Card eyebrow="PORTFOLIO" title="Custom quote" min={148}>
            For multi-site demand, shared reporting and procurement coordination.
          </Card>
        </Cards>
      </Section>

      <Section
        id="demo"
        tone="dark"
        eyebrow="DEMO INQUIRY"
        title="Walk through a batch with us"
        intro="Share an upcoming project and we’ll show you the catalogue, evidence pack and quoting process."
      >
        <InquiryForm
          idPrefix="demo"
          subject="Demo request: Commonwork"
          messageLabel="Project and material needs"
          messagePlaceholder="Tell us the material, volume, intended use and target delivery window."
          submitLabel="Request a demo"
        />
      </Section>
    </>
  );
}
