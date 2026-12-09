import { Card, Cards, Faq, Intro, RecordList, Section, SourceLink } from '../components/ui.jsx';

const BATCH_ROWS = [
  ['Source', 'Example processing facility · incoming material ID not supplied'],
  [
    'Treatment',
    'Example workflow: ageing, metal separation and grading · treatment log not supplied',
  ],
  ['Engineering results', 'Example grading target: 0–4 mm · performance report not supplied'],
  [
    'Leaching results',
    'No report supplied · compare measured concentrations and reporting limits against applicable criteria',
  ],
  ['Engineer decision', 'Pending · not cleared for release'],
  [
    'Destination',
    'Not assigned · record buyer, site, permitted use and delivery reference at dispatch',
  ],
];

const FAQ_ITEMS = [
  [
    'Can contaminants leach from bottom ash?',
    'Yes. Exposure to water and site conditions can affect what leaches. Review batch-specific lab results and the intended use before release.',
  ],
  [
    'How are heavy metals handled?',
    'Check relevant analytes against the applicable criteria, retain the full laboratory report, and hold or reject lots that lack evidence or exceed applicable limits.',
  ],
  [
    'Do European rules establish a common safety standard?',
    'No. Zero Waste Europe has raised concerns about inconsistent national rules, testing and limits across Europe, including risks of long-term leaching. Those concerns are not a substitute for applying Singapore requirements.',
  ],
];

export default function Trust() {
  return (
    <>
      <Intro
        eyebrow="03 / TRUST & COMPLIANCE"
        title="Every batch needs evidence."
        lede="See what gets tested, how material is traced, and who can approve release for a specific project use."
        checklistTitle="RELEASE GATES"
        checklist={[
          '01   Independent lab results',
          '02   Engineer’s written sign-off',
          '03   Applicable approvals',
        ]}
      />

      <Section
        tone="dark"
        variant="wide"
        eyebrow="01 / TESTING & RELEASE"
        title="AI can flag a batch. It cannot approve one."
        intro="AI prioritises testing, but lab results and an engineer’s sign-off remain the legal basis for batch release, subject to applicable approvals."
      >
        <Cards>
          <Card eyebrow="01 / SAMPLE" title="Identify and sample the lot" min={160}>
            Document batch boundaries and chain of custody. AI flags variability or missing evidence
            for follow-up.
          </Card>
          <Card eyebrow="02 / TEST" title="Use an independent laboratory" min={160}>
            Record grading and relevant performance tests, plus leaching results against the
            criteria for the proposed use.
          </Card>
          <Card eyebrow="03 / RELEASE" title="Require an engineer’s sign-off" min={160}>
            Record the signed decision, use restrictions and required approvals. Hold lots with
            missing or out-of-spec results.
          </Card>
        </Cards>
      </Section>

      <Section
        variant="wide"
        eyebrow="02 / SINGAPORE STANDARDS"
        title="Check the proposed use against NEA guidance"
        intro="NEA’s provisional NEWSand™ Reference Values address use of waste-to-energy incineration bottom ash and municipal solid waste slag as fine aggregate replacement for specified terrestrial construction applications."
      >
        <Cards>
          <Card eyebrow="SCOPE" title="Check the feedstock and application" min={160}>
            NEA identifies road base and sub-base layers and non-structural concrete in its
            NEWSand™ work. Do not assume other residues or uses qualify.
          </Card>
          <Card eyebrow="REVIEW" title="Record the applicable criteria" min={160}>
            Keep the test method, criteria and version in the batch file. Confirm project-specific
            requirements and approvals. This is not a claim of NEA endorsement.
          </Card>
        </Cards>
        <div>
          <SourceLink href="https://www.nea.gov.sg/service-and-information/waste-management/waste-minimisation-recycling/provisional-environmental-standards-for-newsand">
            Primary source: NEA · Provisional environmental standards for NEWSand™
          </SourceLink>
        </div>
      </Section>

      <Section
        tone="sage"
        variant="wide"
        eyebrow="03 / TRACEABILITY"
        title="A digital record follows the material"
        intro="Illustrative record only. No test certificate, approval or shipment is represented."
      >
        <RecordList heading={'RS-EX01  /  Recycled sand'} badge="SAMPLE · ON HOLD" rows={BATCH_ROWS} />
      </Section>

      <Section
        variant="wide"
        eyebrow="04 / SAFETY FAQ"
        title="Leaching and heavy metals"
        intro="Safety depends on the batch, the exposure conditions and where the material will be used."
      >
        <Faq items={FAQ_ITEMS} />
        <div>
          <SourceLink href="https://zerowasteeurope.eu/wp-content/uploads/2026/05/ZWE_May26_IBA-report_EN-1.pdf">
            Reference: Zero Waste Europe · A toxic legacy (2026)
          </SourceLink>
        </div>
      </Section>
    </>
  );
}
