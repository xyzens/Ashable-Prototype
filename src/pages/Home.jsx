import { ButtonLink, Section, SourceLink } from '../components/ui.jsx';

const NEA_URL =
  'https://www.nea.gov.sg/service-and-information/waste-management/solid-waste-management-infrastructure-in-singapore';
const AIS_URL =
  'https://www.asiainfrasolutions.com/wp-content/uploads/2026/08/AIS_Construction_Cost_Review_202607-1.pdf';

const METRICS = [
  {
    value: '1,994 t/day',
    text: 'Average 2025 intake at Semakau: incineration ash and non-incinerable waste combined.',
    source: 'NEA · Solid waste infrastructure',
    href: NEA_URL,
  },
  {
    value: '350 ha',
    text: 'Area of Semakau, Singapore’s only landfill.',
    source: 'NEA · Solid waste infrastructure',
    href: NEA_URL,
  },
  {
    value: 'S$26.97/t',
    text: 'Singapore concreting-sand benchmark, Q1 2026. Not a virgin-only or recycled quote.',
    source: 'AIS · Construction Cost Review',
    href: AIS_URL,
  },
];
const IMPACT_STATS = [
  ['536k t', 'of ash reused every year by 2033, instead of buried'],
  ['4.4%', 'of Singapore’s concrete sand replaced'],
  ['S$2.4M', 'saved by buyers every year'],
];
const STEPS = [
  ['01', 'Find material', 'Share the grading, intended use, site and delivery window.'],
  ['02', 'Get matched', 'Compare suitable lots, current stock and delivered quotes.'],
  [
    '03',
    'Receive the records',
    'Get the released batch record, signed reports and delivery documents.',
  ],
];

// The illustration is exported from the Figma node "Hero artwork · Botanical
// field study" and saved as public/assets/hero-fern.svg (see README).
function HeroArt() {
  const src = `${import.meta.env.BASE_URL}assets/hero-fern.svg`;
  return (
    <div className="hero__art" role="img" aria-label="Botanical field study illustration of a fern">
      <img
        src={src}
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          if (import.meta.env.DEV) {
            console.warn('Missing public/assets/hero-fern.svg. See README, "Add the hero illustration".');
          }
        }}
      />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__cols">
            <div className="hero__copy">
              <p className="hero__kicker">{'RECYCLED CONSTRUCTION MATERIALS  /  SINGAPORE'}</p>
              <h1 className="serif">Recycled materials, ready for review.</h1>
              <p className="hero__lede">
                Source certified recycled sand and aggregate, with batch records and compliance
                paperwork in one place.
              </p>
              <div className="hero__actions">
                <ButtonLink to="/buyers" size="lg">
                  I’m a contractor or developer
                </ButtonLink>
                <ButtonLink to="/sellers" variant="secondary" size="lg">
                  I’m a waste processor or plant operator
                </ButtonLink>
              </div>
            </div>
            <HeroArt />
          </div>
        </div>
      </section>

      <Section
        tone="sage"
        variant="home"
        eyebrow="01 / THE NUMBERS"
        title="Why procurement needs another option"
      >
        <div className="cards">
          {METRICS.map((m) => (
            <div className="card metric" key={m.value} style={{ minHeight: 166 }}>
              <p className="serif metric__value">{m.value}</p>
              <p className="card__body">{m.text}</p>
              <SourceLink href={m.href}>{m.source}</SourceLink>
            </div>
          ))}
        </div>
        <p className="note">
          Recycled-price comparisons require a comparable quote. Platform diversion tonnage is not
          yet verified.
        </p>
      </Section>

      <Section variant="home" eyebrow="02 / HOW IT WORKS" title="From specification to delivery">
        <div className="steps">
          {STEPS.map(([n, title, text]) => (
            <div className="step" key={n}>
              <hr />
              <p className="eyebrow">{n}</p>
              <h3>{title}</h3>
              <p className="step__text">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="dark"
        variant="home"
        eyebrow="03 / TRUST & COMPLIANCE"
        title="No batch is cleared by AI."
        intro="AI prioritises testing, but lab results and an engineer’s sign-off remain the legal basis for batch release, subject to applicable approvals."
      >
        <div>
          <ButtonLink to="/trust" variant="light">
            Explore testing and traceability
          </ButtonLink>
        </div>
      </Section>
            <section className="section section--home impact">
        <div className="container">
          <div className="impact__copy">
            <p className="eyebrow">04 / THE IMPACT</p>
            <h2 className="serif">A longer life for Semakau</h2>
            <p className="section__intro">
              Every tonne of ash we reuse is a tonne that doesn’t take up landfill space. In our
              base case, Semakau lasts to about 2047 instead of 2035.
            </p>
            <div>
              <ButtonLink to="/government" variant="secondary">
                See the Semakau research plan
              </ButtonLink>
            </div>
          </div>
          <div className="impact__data">
            <div className="bar">
              <p className="bar__label"><span>Without Ashable</span><span>Full by ~2035</span></p>
              <div className="bar__track" role="img" aria-label="Semakau full by about 2035 without Ashable">
                <div className="bar__fill bar__fill--grey" style={{ width: '34.8%' }} />
              </div>
            </div>
            <div className="bar">
              <p className="bar__label"><span>With Ashable</span><span>Full by ~2047</span></p>
              <div className="bar__track" role="img" aria-label="Semakau full by about 2047 with Ashable">
                <div className="bar__fill bar__fill--green" style={{ width: '87%' }} />
              </div>
            </div>
            <p className="bar__axis">
              <span>2027</span><span>2035</span><span>2040</span><span>2047</span><span>2050</span>
            </p>
            {IMPACT_STATS.map(([num, text]) => (
              <div className="impact__row" key={num}>
                <p className="serif impact__num">{num}</p>
                <p className="impact__text">{text}</p>
              </div>
            ))}
            <p className="impact__tags"><span>SDG 9</span><span>SDG 11</span><span>SDG 12</span></p>
            <p className="note">
              Base case projection. Assumes NEWSand 20% below sand price and ash treatment of S$18/t
              or less.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
