import InquiryForm from '../components/InquiryForm.jsx';
import { Card, Cards, Intro, RecordList, Section, SourceLink } from '../components/ui.jsx';

const PILOT = { label: 'Discuss a pilot', to: '/government', target: 'pilot' };

const ASH_ROWS = [
  ['Map and register', 'Cell ID, location, depth, deposit history and confidence level.'],
  [
    'Characterise material',
    'Record stream identity and variability; obtain physical, chemical and leaching results relevant to the proposed use.',
  ],
  [
    'Report evidence gaps',
    'No project sampling, test results or recoverable tonnage are shown. Mark unknown areas explicitly.',
  ],
];

export default function Government() {
  return (
    <>
      <Intro
        eyebrow="04 / PUBLIC SECTOR & RESEARCH"
        title="Study Semakau before making a reuse claim."
        lede="A proposed framework for mapping landfill cells and assessing ash quality. No site access, sampling results or recoverable volume is assumed."
        cta={PILOT}
        checklistTitle="RESEARCH SCOPE"
        checklist={[
          '01   Cell and deposit mapping',
          '02   Ash quality and variability',
          '03   Pilot safeguards and review',
        ]}
      />

      <Section
        tone="sage"
        variant="wide"
        eyebrow="01 / SEMAKAU MAPPING"
        title="Map by cell, depth and material stream"
        intro="Public context below is not a survey map. Cell coordinates, sampling access and survey data have not been provided."
      >
        <Cards>
          <Card eyebrow="PHASE 1 / PUBLIC CONTEXT" title="11 landfill cells" min={160}>
            Public reporting describes 11 cells separated by internal bunds. Actual boundaries and
            as-built details require authorised spatial records.
          </Card>
          <Card eyebrow="PHASE 2 / PUBLIC CONTEXT" title="157 hectares" min={160}>
            Public reporting describes this area as former sea space converted to landfill. This is
            not an estimate of recoverable material.
          </Card>
        </Cards>
        <div>
          <SourceLink href="https://www.edb.gov.sg/en/business-insights/insights/studies-ongoing-to-determine-if-waste-on-semakau-could-be-mined-to-build-tuas-port.html">
            Source: Singapore EDB · Study of potential Semakau waste recovery (2023)
          </SourceLink>
        </div>
      </Section>

      <Section
        variant="wide"
        eyebrow="02 / ASH QUALITY"
        title="Do not assume uniform ash quality"
        intro="Separate bottom ash, fly ash, non-incinerable waste and mixed deposits. Evidence or criteria for one stream do not transfer automatically to another."
      >
        <RecordList rows={ASH_ROWS} />
      </Section>

      <Section
        tone="sage"
        variant="wide"
        eyebrow="03 / PILOT PATHWAY"
        title="Decide whether a pilot is warranted"
        intro="Start with feasibility, permissions and monitoring. Research findings do not grant permission to extract or reuse material."
      >
        <Cards>
          <Card eyebrow="01 / SCOPE" title="Agree the research boundary" min={160}>
            Confirm site permissions, responsibilities and protected-area constraints.
          </Card>
          <Card eyebrow="02 / CHARACTERISE" title="Plan representative sampling" min={160}>
            Review variability with qualified specialists and agree how results and uncertainties
            will be reported.
          </Card>
          <Card eyebrow="03 / EVALUATE" title="Test a specific proposed use" min={160}>
            Define safeguards, monitoring, stop criteria and the approvals required before any
            pilot.
          </Card>
        </Cards>
      </Section>

      <Section
        id="pilot"
        tone="dark"
        variant="wide"
        eyebrow="PUBLIC-SECTOR INQUIRY"
        title="Discuss a research or pilot brief"
        intro="Send the study objective, intended reuse, available mapping or lab evidence, and the approvals already in place."
      >
        <InquiryForm
          compact
          idPrefix="pilot"
          subject="Research or pilot brief: Commonwork"
          emailPlaceholder="name@agency.gov.sg"
          companyLabel="Organisation"
          companyPlaceholder="Agency or research partner"
          messageLabel="Study brief"
          messagePlaceholder="What are you investigating, and what data do you already have?"
          submitLabel="Discuss a pilot"
        />
      </Section>
    </>
  );
}
