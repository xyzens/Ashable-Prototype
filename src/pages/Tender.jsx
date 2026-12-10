import { useState } from 'react';
import { Section } from '../components/ui.jsx';

const SAMPLE =
  'Supply and delivery of approximately 1,200 tonnes of road sub-base material, Grade 1, for road works at Tuas. Contractors may propose recycled aggregates as an alternative, subject to approval. Fines content not to exceed 8%. Delivery to be completed by end March 2027. Tenderers shall submit test certificates with each consignment.';

// Demo batches (sample data, not real stock).
const BATCHES = [
  { id: 'A-12', src: 'Tuas South plant', reg: 'west', t: 500, fines: 6, grade: 1, pass: true },
  { id: 'B-07', src: 'Senoko plant', reg: 'north', t: 500, fines: 11, grade: 2, pass: false },
  { id: 'C-03', src: 'Keppel Seghers Tuas', reg: 'west', t: 350, fines: 5, grade: 1, pass: true },
  { id: 'D-15', src: 'Senoko plant', reg: 'north', t: 500, fines: 8, grade: 1, pass: true },
];

function score(b, r) {
  const maxFines = r.max_fines_pct == null ? 10 : r.max_fines_pct;
  const grade = r.grade || 2;
  let s = b.pass ? 40 : 0;
  s += b.fines <= maxFines ? 20 : 5;
  s += b.reg === r.region ? 20 : 8;
  s += b.grade <= grade ? 20 : 0;
  return s;
}

const PLACES = {
  tuas: 'west', jurong: 'west', 'bukit batok': 'west', 'choa chu kang': 'west', pioneer: 'west',
  woodlands: 'north', sembawang: 'north', yishun: 'north', kranji: 'north', 'sungei kadut': 'north',
  changi: 'east', tampines: 'east', 'pasir ris': 'east', punggol: 'east', sengkang: 'east',
  marina: 'central', 'bukit timah': 'central', 'toa payoh': 'central', 'ang mo kio': 'central',
};
const USES = [
  'road sub-base', 'sub-base', 'base course', 'road base', 'backfill', 'precast', 'non-structural concrete',
  'structural concrete', 'concrete', 'embankment', 'drainage', 'paving',
];
const MONTHS =
  '(?:January|February|March|April|May|June|July|August|September|October|November|December)';

// Simple pattern matching. A language model would replace this in production.
function extract(text) {
  const t = text.replace(/\s+/g, ' ');
  const low = t.toLowerCase();
  const q = t.match(/([\d,]+(?:\.\d+)?)\s*(?:tonnes?|tons?|mt)\b/i);
  const g = t.match(/grade\s*([12])/i);
  const f = t.match(/fines?[^.%]{0,60}?(\d+(?:\.\d+)?)\s*%/i);
  const d = t.match(
    new RegExp(`(?:by|before|no later than|completed by)\\s+((?:the\\s+)?(?:end of\\s+|end\\s+)?(?:\\d{1,2}\\s+)?${MONTHS}\\s+\\d{4})`, 'i')
  ) || t.match(new RegExp(`((?:\\d{1,2}\\s+)?${MONTHS}\\s+\\d{4})`, 'i'));
  const doc = t.match(
    /(?:submit|provide|supply)\s+([^.]*?(?:certificates?|reports?|records?|test results)[^.]*)/i
  );
  const place = Object.keys(PLACES).find((p) => low.includes(p));
  const use = USES.find((u) => low.includes(u));
  let recycled = 'unclear';
  if (/(no|not)[^.]{0,40}recycled|recycled[^.]{0,40}not (?:be )?(?:permitted|allowed|accepted)/i.test(t)) {
    recycled = 'no';
  } else if (/recycled|alternative/i.test(t) && /propose|permitted|allowed|accepted|alternative/i.test(t)) {
    recycled = 'yes';
  }
  return {
    use: use || null,
    quantity_t: q ? Number(q[1].replace(/,/g, '')) : null,
    grade: g ? Number(g[1]) : null,
    location: place ? place.replace(/\b\w/g, (c) => c.toUpperCase()) : null,
    region: place ? PLACES[place] : 'unknown',
    deadline: d ? d[1] : null,
    max_fines_pct: f ? Number(f[1]) : null,
    recycled_allowed: recycled,
    documents_required: doc ? doc[1].trim() : null,
  };
}

const show = (v) => (v == null || v === '' ? 'Not stated' : String(v));

export default function Tender() {
  const [text, setText] = useState(SAMPLE);
  const [r, setR] = useState(null);

  function read() {
    setR(extract(text));
  }

  const rows = r && [
    ['Use', r.use],
    ['Quantity', r.quantity_t == null ? null : `${Number(r.quantity_t).toLocaleString()} t`],
    ['Grade', r.grade],
    ['Location', r.location],
    ['Deadline', r.deadline],
    ['Maximum fines', r.max_fines_pct == null ? null : `${r.max_fines_pct}%`],
    ['Recycled allowed', r.recycled_allowed],
    ['Paperwork', r.documents_required],
  ];
  const ranked = r && BATCHES.map((b) => [b, score(b, r)]).sort((x, y) => y[1] - x[1]);

  return (
    <Section
      variant="wide"
      eyebrow="TENDER READER"
      title="Paste a tender, get the requirements."
      intro="Paste a tender and we pull out what the project needs, then rank demo batches against it. This prototype reads common tender wording with pattern matching. A language model would handle any format in production, and a person should always check the result."
    >
      <div className="form">
        <div className="field">
          <label htmlFor="tender-text">Tender text (sample)</label>
          <textarea
            id="tender-text"
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div>
          <button type="button" className="btn btn--primary btn--form" onClick={read}>
            Read tender
          </button>
        </div>
      </div>

      {r && (
        <div className="tender__out">
          <div className="record">
            {rows.map(([label, value]) => (
              <div className="record__row" key={label}>
                <p className="record__label">{label}</p>
                <p className="record__value">{show(value)}</p>
              </div>
            ))}
          </div>
          <div className="tender__matches">
            <p className="eyebrow tender__heading">MATCHING DEMO BATCHES</p>
            {ranked.map(([b, s], i) => (
              <div className="tender__match" key={b.id}>
                <div>
                  <p className="tender__match-title">
                    {i + 1}. Batch {b.id} · {b.t} t · {b.src}
                  </p>
                  <span className={`badge ${b.pass ? 'tender__pill--ok' : 'tender__pill--no'}`}>
                    {b.pass ? 'Likely pass' : 'Likely fail'}
                  </span>
                </div>
                <p className="serif tender__score">{s}%</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <p className="note">Prototype: sample text, demo batches and rule-based reading.</p>
    </Section>
  );
}
