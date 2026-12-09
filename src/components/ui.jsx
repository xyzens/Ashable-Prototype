import { Link } from 'react-router-dom';

/** A link that navigates to a page and optionally scrolls to a section id. */
export function CtaLink({ cta, className = 'btn btn--primary', children }) {
  return (
    <Link to={cta.to} state={{ scrollTo: cta.target }} className={className}>
      {children || cta.label}
      <span aria-hidden="true">{'  ↗'}</span>
    </Link>
  );
}

/** Button-styled router link (no scrolling). */
export function ButtonLink({ to, variant = 'primary', size, children }) {
  const cls = ['btn', `btn--${variant}`, size ? `btn--${size}` : ''].join(' ').trim();
  return (
    <Link to={to} className={cls}>
      {children}
      <span aria-hidden="true">{'  ↗'}</span>
    </Link>
  );
}

/**
 * A page section. tone: plain | sage | dark. `variant="wide"` or "home"
 * adjust vertical rhythm to match the design.
 */
export function Section({ id, tone = 'plain', variant, eyebrow, title, intro, children }) {
  const band = tone === 'sage' ? 'band--sage' : tone === 'dark' ? 'band--dark' : '';
  const cls = ['section', variant ? `section--${variant}` : '', band].filter(Boolean).join(' ');
  return (
    <section id={id} className={cls}>
      <div className="container">
        {(eyebrow || title || intro) && (
          <div className="section__head">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2 className="serif">{title}</h2>}
            {intro && <p className="section__intro">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** Page introduction: kicker, headline, lede, optional button, checklist card. */
export function Intro({ eyebrow, title, lede, cta, checklistTitle, checklist }) {
  return (
    <section className="intro">
      <div className="container">
        <div className="intro__cols">
          <div className="intro__copy">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="serif">{title}</h1>
            <p className="intro__lede">{lede}</p>
            {cta && <CtaLink cta={cta} />}
          </div>
          <aside className="checklist" aria-label={checklistTitle}>
            <p className="eyebrow">{checklistTitle}</p>
            <ul>
              {checklist.map((item) => (
                <li key={item}>
                  <hr />
                  <span className="checklist__text">{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function Cards({ children }) {
  return <div className="cards">{children}</div>;
}

export function Card({ eyebrow, title, children, min = 150 }) {
  return (
    <div className="card" style={{ minHeight: min }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h3 className="serif">{title}</h3>
      <p className="card__body">{children}</p>
    </div>
  );
}

export function SourceLink({ href, children }) {
  return (
    <a className="source" href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/**
 * Comparison table. `cols` is a CSS grid-template-columns value.
 * On small screens rows stack and each cell shows its column label.
 */
export function Table({ label, columns, rows, cols }) {
  return (
    <div className="table" role="table" aria-label={label} style={{ '--cols': cols }}>
      <div className="table__row table__head" role="row">
        {columns.map((c) => (
          <div key={c} role="columnheader">
            {c}
          </div>
        ))}
      </div>
      {rows.map((row) => (
        <div className="table__row" role="row" key={row[0]}>
          {row.map((cell, j) => (
            <div
              key={columns[j]}
              role="cell"
              data-label={columns[j]}
              className={j === 0 ? 'table__cell table__cell--first' : 'table__cell'}
            >
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Label / value list. Pass `heading` + `badge` for the batch-record variant. */
export function RecordList({ rows, heading, badge }) {
  return (
    <div className={heading ? 'record record--batch' : 'record'}>
      {heading && (
        <div className="record__head">
          <h3 className="serif">{heading}</h3>
          {badge && <span className="badge">{badge}</span>}
        </div>
      )}
      {rows.map(([label, value]) => (
        <div className="record__row" key={label}>
          <div className="record__label">{label}</div>
          <p className="record__value">{value}</p>
        </div>
      ))}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <div className="faq__item" key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </div>
  );
}
